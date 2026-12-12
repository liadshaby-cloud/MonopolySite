"""Validate the delivery inventory and run the SCORM lifecycle regression suite."""
# Prepare or validate the following build step.
from pathlib import Path
# Prepare or validate the following build step.
from html.parser import HTMLParser
# Prepare or validate the following build step.
from collections import Counter
# Prepare or validate the following build step.
# Prepare or validate the following build step.
import json
# Prepare or validate the following build step.
import subprocess
# Prepare or validate the following build step.
import sys
# Prepare or validate the following build step.
import xml.etree.ElementTree as XML

# Prepare or validate the following build step.
PROJECT_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PROJECT_ROOT / 'scripts'))
# Prepare or validate the following build step.
from build_scorm import build_package, PACKAGE_ROOT, CONTENT_NAMESPACE, SCORM_NAMESPACE

# Prepare or validate the following build step.
class SiteMarkup(HTMLParser):
    """Collect identifiers, resource links, and inline CSS without rendering the page."""
    # Prepare or validate the following build step.
    def __init__(self):
        # Prepare or validate the following build step.
        super().__init__()
        # Prepare or validate the following build step.
        self.identifiers = []
        # Prepare or validate the following build step.
        self.resources = []
        # Prepare or validate the following build step.
        self.inline_styles = []
        # Prepare or validate the following build step.
        self.labels = []
        self.headings = []
        self.images_without_alt = []
        self.markup = (PROJECT_ROOT / 'index.html').read_text()
        # Prepare or validate the following build step.
        self.feed(self.markup)

    # Prepare or validate the following build step.
    def handle_starttag(self, tag, attributes):
        # Prepare or validate the following build step.
        values = dict(attributes)
        if tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self.headings.append(tag)
        if tag == "img" and "alt" not in values:
            self.images_without_alt.append(values.get("src", "unknown"))
        if 'id' in values:
            self.identifiers.append(values['id'])
        if tag == 'style' or 'style' in values:
            # Prepare or validate the following build step.
            self.inline_styles.append(tag)
        for name in ['src', 'href']:
            value = values.get(name, '')
            if value.startswith(('js/', 'css/', 'assets/')):
                self.resources.append(value.split('?')[0])
        if 'aria-labelledby' in values:
            self.labels.extend(values['aria-labelledby'].split())

# Prepare or validate the following build step.
def validate():
    """Fail before delivery if a resource, manifest, or SCORM scenario is broken."""
    # Prepare or validate the following build step.
    markup = SiteMarkup()
    assert not markup.images_without_alt, 'Image without alt attribute'
    assert markup.markup.count('class="floating-tool-label"') == 2, 'Two visible tool captions required'
    assert '>נגישות</span>' in markup.markup and '>מילון מושגים</span>' in markup.markup, 'Tool caption text missing'
    assert markup.headings.count('h1') == 1, 'One main heading required'
    assert all(heading in ('h1', 'h2') for heading in markup.headings), 'Unexpected heading level'
    assert not [name for name, count in Counter(markup.identifiers).items() if count > 1], 'Duplicate HTML IDs'
    assert not markup.inline_styles, 'Inline CSS in HTML'
    linked_code = [path for path in markup.resources if path.startswith(('css/', 'js/'))]
    assert len(linked_code) == len(set(linked_code)), 'Duplicate script or stylesheet loading'
    # Prepare or validate the following build step.
    for resource in markup.resources:
        assert (PROJECT_ROOT / resource).is_file(), f'Missing resource: {resource}'
    # Prepare or validate the following build step.
    for label in markup.labels:
        assert label in markup.identifiers, f'Missing accessible label target: {label}'
    assert 'scormLearnerGreeting' in markup.identifiers
    for file in ['css/style.css', 'css/tabletop.css', 'css/mobile.css', 'css/shelf-fronts.css']:
        # Prepare or validate the following build step.
        css = (PROJECT_ROOT / file).read_text()
        assert css.count('{') == css.count('}'), f'Unbalanced CSS: {file}'
    # Prepare or validate the following build step.
    package_files = build_package()
    assert 'README.md' in package_files, 'SCORM package README missing'
    import re
    assert all(re.fullmatch(r'[a-z0-9_./-]+', name) or name == 'README.md' for name in package_files), 'Delivery filenames must use English lowercase names'
    namespace = {'cp': CONTENT_NAMESPACE, 'adlcp': SCORM_NAMESPACE}
    manifest = XML.parse(PACKAGE_ROOT / 'imsmanifest.xml').getroot()
    assert manifest.find('cp:metadata/cp:schemaversion', namespace).text == '1.2'
    resource = manifest.find('cp:resources/cp:resource', namespace)
    assert resource.get(f'{{{SCORM_NAMESPACE}}}scormtype') == 'sco'
    assert resource.get('href') == 'index.html'
    listed_files = [item.get('href') for item in resource.findall('cp:file', namespace)]
    assert sorted(listed_files) == sorted(package_files), 'Incomplete manifest'
    # Prepare or validate the following build step.
    for path in listed_files:
        assert (PACKAGE_ROOT / path).is_file(), f'Missing packaged resource: {path}'
    assert not manifest.findall('.//adlcp:masteryscore', namespace), 'Mastery score would bypass the required question'
    source = (PROJECT_ROOT / 'js/scorm-init.js').read_text()
    regression_tests = (PROJECT_ROOT / 'tests/scorm.test.js').read_text()
    if sys.platform == 'darwin':
        sys.path.insert(0, str(PROJECT_ROOT / 'tests'))
        # Prepare or validate the following build step.
        from javascript_runtime import JavaScript
        # Prepare or validate the following build step.
        runtime = JavaScript()
        for filename in ['js/main.js', 'js/mobile.js', 'js/scorm-init.js', 'js/accessibility.js', 'js/learning-progress.js']:
            runtime.evaluate('new Function(' + json.dumps((PROJECT_ROOT / filename).read_text()) + ');')
        print(runtime.evaluate('const ACCESSIBILITY_SOURCE=' + json.dumps((PROJECT_ROOT / 'js/accessibility.js').read_text()) + ';\n' + (PROJECT_ROOT / 'tests/accessibility.test.js').read_text()))
        print(runtime.evaluate('const SCORM_SOURCE=' + json.dumps(source) + ';\n' + regression_tests))
        application_source = 'const document={addEventListener(){}};const window={};' + (PROJECT_ROOT / 'js/main.js').read_text()
        print(JavaScript().evaluate(application_source + '\n' + (PROJECT_ROOT / 'tests/practice.test.js').read_text()))
        rendering_inputs = '\nconst MOBILE_SOURCE=' + json.dumps((PROJECT_ROOT / 'js/mobile.js').read_text()) + ';\nconst PAGE_SOURCE=' + json.dumps((PROJECT_ROOT / 'index.html').read_text()) + ';'
        print(JavaScript().evaluate(application_source + rendering_inputs + '\n' + (PROJECT_ROOT / 'tests/rendering-regressions.test.js').read_text()))
        print(JavaScript().evaluate(rendering_inputs + '\n' + (PROJECT_ROOT / 'tests/finder-mobile.test.js').read_text()))
        from javascript_runtime import JavaScript
        print(JavaScript().evaluate(application_source + '\n' + (PROJECT_ROOT / 'tests/assessment-report.test.js').read_text()))
        print(JavaScript().evaluate(application_source + '\nconst PROGRESS_SOURCE=' + json.dumps((PROJECT_ROOT / 'js/learning-progress.js').read_text()) + ';\n' + (PROJECT_ROOT / 'tests/progress.test.js').read_text()))
    # Prepare or validate the following build step.
    else:
        keyboard_program = 'const ACCESSIBILITY_SOURCE=' + json.dumps((PROJECT_ROOT / 'js/accessibility.js').read_text()) + ';\n' + (PROJECT_ROOT / 'tests/accessibility.test.js').read_text()
        subprocess.run(['node', '-e', keyboard_program], check=True)
        program = 'const SCORM_SOURCE=' + json.dumps(source) + ';\n' + regression_tests
        subprocess.run(['node', '-e', program], check=True)
        application_source = 'const document={addEventListener(){}};const window={};' + (PROJECT_ROOT / 'js/main.js').read_text()
        for test_name in ['practice.test.js', 'rendering-regressions.test.js', 'finder-mobile.test.js', 'assessment-report.test.js', 'progress.test.js']:
            extra_source = ('\nconst PROGRESS_SOURCE=' + json.dumps((PROJECT_ROOT / 'js/learning-progress.js').read_text()) + ';') if test_name == 'progress.test.js' else ''
            if test_name in ['rendering-regressions.test.js', 'finder-mobile.test.js']:
                extra_source = '\nconst MOBILE_SOURCE=' + json.dumps((PROJECT_ROOT / 'js/mobile.js').read_text()) + ';\nconst PAGE_SOURCE=' + json.dumps((PROJECT_ROOT / 'index.html').read_text()) + ';'
            subprocess.run(['node', '-e', application_source + extra_source + '\n' + (PROJECT_ROOT / 'tests' / test_name).read_text()], check=True)
    print(f'PASS: HTML IDs, ARIA label targets, external CSS, resource links, {len(package_files)} SCORM resources, lifecycle cases.')

if __name__ == '__main__':
    # Prepare or validate the following build step.
    validate()
