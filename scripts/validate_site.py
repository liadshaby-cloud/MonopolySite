"""Validate the delivery inventory and run the SCORM lifecycle regression suite."""
# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
from pathlib import Path
# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
from html.parser import HTMLParser
# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
from collections import Counter
# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
import hashlib
# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
import json
# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
import subprocess
# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
import sys
# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
import xml.etree.ElementTree as XML

# שמירת ערך המשמש לשלבי העיבוד הבאים.
PROJECT_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PROJECT_ROOT / 'scripts'))
# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
from build_scorm import build_package, PACKAGE_ROOT, CONTENT_NAMESPACE, SCORM_NAMESPACE

# הגדרת רכיב הבדיקה ואחריותו.
class SiteMarkup(HTMLParser):
    """Collect identifiers, resource links, and inline CSS without rendering the page."""
    # הגדרת פעולת עזר לבנייה או לבדיקת תקינות.
    def __init__(self):
        # ביצוע שלב באימות או בבניית התוצר.
        super().__init__()
        # שמירת ערך המשמש לשלבי העיבוד הבאים.
        self.identifiers = []
        # שמירת ערך המשמש לשלבי העיבוד הבאים.
        self.resources = []
        # שמירת ערך המשמש לשלבי העיבוד הבאים.
        self.inline_styles = []
        # שמירת ערך המשמש לשלבי העיבוד הבאים.
        self.labels = []
        self.headings = []
        self.images_without_alt = []
        self.markup = (PROJECT_ROOT / 'index.html').read_text()
        # ביצוע שלב באימות או בבניית התוצר.
        self.feed(self.markup)

    # הגדרת פעולת עזר לבנייה או לבדיקת תקינות.
    def handle_starttag(self, tag, attributes):
        # שמירת ערך המשמש לשלבי העיבוד הבאים.
        values = dict(attributes)
        if tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self.headings.append(tag)
        if tag == "img" and "alt" not in values:
            self.images_without_alt.append(values.get("src", "unknown"))
        if 'id' in values:
            self.identifiers.append(values['id'])
        if tag == 'style' or 'style' in values:
            # ביצוע שלב באימות או בבניית התוצר.
            self.inline_styles.append(tag)
        for name in ['src', 'href']:
            value = values.get(name, '')
            if value.startswith(('js/', 'css/', 'assets/')):
                self.resources.append(value.split('?')[0])
        if 'aria-labelledby' in values:
            self.labels.extend(values['aria-labelledby'].split())

# הגדרת פעולת עזר לבנייה או לבדיקת תקינות.
def validate():
    """Fail before delivery if a resource, manifest, or SCORM scenario is broken."""
    # שמירת ערך המשמש לשלבי העיבוד הבאים.
    markup = SiteMarkup()
    assert not markup.images_without_alt, 'Image without alt attribute'
    assert markup.headings.count('h1') == 1, 'One main heading required'
    assert all(heading in ('h1', 'h2') for heading in markup.headings), 'Unexpected heading level'
    assert not [name for name, count in Counter(markup.identifiers).items() if count > 1], 'Duplicate HTML IDs'
    assert not markup.inline_styles, 'Inline CSS in HTML'
    linked_code = [path for path in markup.resources if path.startswith(('css/', 'js/'))]
    assert len(linked_code) == len(set(linked_code)), 'Duplicate script or stylesheet loading'
    # מעבר על המשאבים או מקרי הבדיקה.
    for resource in markup.resources:
        assert (PROJECT_ROOT / resource).is_file(), f'Missing resource: {resource}'
    # מעבר על המשאבים או מקרי הבדיקה.
    for label in markup.labels:
        assert label in markup.identifiers, f'Missing accessible label target: {label}'
    assert 'scormLearnerGreeting' in markup.identifiers
    for file in ['css/style.css', 'css/tabletop.css', 'css/mobile.css', 'css/shelf-fronts.css']:
        # שמירת ערך המשמש לשלבי העיבוד הבאים.
        css = (PROJECT_ROOT / file).read_text()
        assert css.count('{') == css.count('}'), f'Unbalanced CSS: {file}'
    # שמירת ערך המשמש לשלבי העיבוד הבאים.
    package_files = build_package()
    namespace = {'cp': CONTENT_NAMESPACE, 'adlcp': SCORM_NAMESPACE}
    manifest = XML.parse(PACKAGE_ROOT / 'imsmanifest.xml').getroot()
    assert manifest.find('cp:metadata/cp:schemaversion', namespace).text == '1.2'
    resource = manifest.find('cp:resources/cp:resource', namespace)
    assert resource.get(f'{{{SCORM_NAMESPACE}}}scormtype') == 'sco'
    assert resource.get('href') == 'index.html'
    listed_files = [item.get('href') for item in resource.findall('cp:file', namespace)]
    assert sorted(listed_files) == sorted(package_files), 'Incomplete manifest'
    # מעבר על המשאבים או מקרי הבדיקה.
    for path in listed_files:
        assert (PACKAGE_ROOT / path).is_file(), f'Missing packaged resource: {path}'
    assert not manifest.findall('.//adlcp:masteryscore', namespace), 'Mastery score would bypass the required question'
    source = (PROJECT_ROOT / 'js/scorm-init.js').read_text()
    regression_tests = (PROJECT_ROOT / 'tests/scorm.test.js').read_text()
    if sys.platform == 'darwin':
        sys.path.insert(0, str(PROJECT_ROOT / 'tests'))
        # ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
        from javascript_runtime import JavaScript
        # שמירת ערך המשמש לשלבי העיבוד הבאים.
        runtime = JavaScript()
        for filename in ['js/main.js', 'js/mobile.js', 'js/scorm-init.js', 'js/accessibility.js']:
            runtime.evaluate('new Function(' + json.dumps((PROJECT_ROOT / filename).read_text()) + ');')
        print(runtime.evaluate('const ACCESSIBILITY_SOURCE=' + json.dumps((PROJECT_ROOT / 'js/accessibility.js').read_text()) + ';\n' + (PROJECT_ROOT / 'tests/accessibility.test.js').read_text()))
        print(runtime.evaluate('const SCORM_SOURCE=' + json.dumps(source) + ';\n' + regression_tests))
    # בחירת הפעולה לפי התנאי הנוכחי.
    else:
        keyboard_program = 'const ACCESSIBILITY_SOURCE=' + json.dumps((PROJECT_ROOT / 'js/accessibility.js').read_text()) + ';\n' + (PROJECT_ROOT / 'tests/accessibility.test.js').read_text()
        subprocess.run(['node', '-e', keyboard_program], check=True)
        program = 'const SCORM_SOURCE=' + json.dumps(source) + ';\n' + regression_tests
        subprocess.run(['node', '-e', program], check=True)
    print(f'PASS: HTML IDs, ARIA label targets, external CSS, resource links, {len(package_files)} SCORM resources, lifecycle cases.')

if __name__ == '__main__':
    # ביצוע שלב באימות או בבניית התוצר.
    validate()
