"""Build a clean SCORM 1.2 folder from an explicit source inventory."""
# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
from pathlib import Path
# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
import hashlib
# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
import json
# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
import shutil
# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
import xml.etree.ElementTree as XML

# שמירת ערך המשמש לשלבי העיבוד הבאים.
PROJECT_ROOT = Path(__file__).resolve().parents[1]
PACKAGE_ROOT = PROJECT_ROOT / 'SCORM'
CONTENT_NAMESPACE = 'http://www.imsproject.org/xsd/imscp_rootv1p1p2'
SCORM_NAMESPACE = 'http://www.adlnet.org/xsd/adlcp_rootv1p2'
SOURCE_FILES = ['index.html', 'css/bootstrap.rtl.min.css', 'css/style.css',
                'css/tabletop.css', 'css/mobile.css', 'css/shelf-fronts.css',
                'js/bootstrap.bundle.min.js', 'js/SCORM_API_wrapper.js',
                'js/scorm-init.js', 'js/main.js', 'js/mobile.js', 'js/accessibility.js']

# הגדרת פעולת עזר לבנייה או לבדיקת תקינות.
def build_package():
    """Copy only approved resources and list every packaged file in the manifest."""
    asset_files = json.loads((PROJECT_ROOT / 'scripts/package-assets.json').read_text())
    # שמירת ערך המשמש לשלבי העיבוד הבאים.
    source_paths = SOURCE_FILES + asset_files
    assert len(source_paths) == len(set(source_paths)), 'Duplicate package paths'
    # שמירת ערך המשמש לשלבי העיבוד הבאים.
    content_hashes = {}
    # מעבר על המשאבים או מקרי הבדיקה.
    for relative_path in source_paths:
        # שמירת ערך המשמש לשלבי העיבוד הבאים.
        source_path = PROJECT_ROOT / relative_path
        assert source_path.is_file(), f'Missing resource: {relative_path}'
        # שמירת ערך המשמש לשלבי העיבוד הבאים.
        digest = hashlib.sha256(source_path.read_bytes()).hexdigest()
        assert digest not in content_hashes, f'Duplicate bytes: {relative_path} / {content_hashes.get(digest)}'
        # שמירת ערך המשמש לשלבי העיבוד הבאים.
        content_hashes[digest] = relative_path
    # בחירת הפעולה לפי התנאי הנוכחי.
    if PACKAGE_ROOT.exists():
        # ביצוע שלב באימות או בבניית התוצר.
        shutil.rmtree(PACKAGE_ROOT)
    # מעבר על המשאבים או מקרי הבדיקה.
    for relative_path in source_paths:
        # שמירת ערך המשמש לשלבי העיבוד הבאים.
        destination = PACKAGE_ROOT / relative_path
        # שמירת ערך המשמש לשלבי העיבוד הבאים.
        destination.parent.mkdir(parents=True, exist_ok=True)
        # ביצוע שלב באימות או בבניית התוצר.
        shutil.copyfile(PROJECT_ROOT / relative_path, destination)
    XML.register_namespace('', CONTENT_NAMESPACE)
    XML.register_namespace('adlcp', SCORM_NAMESPACE)
    # הגדרת פעולת עזר לבנייה או לבדיקת תקינות.
    def element(name):
        return f'{{{CONTENT_NAMESPACE}}}{name}'
    manifest = XML.Element(element('manifest'), identifier='KUBIYA_TRAINING', version='1.0.0')
    metadata = XML.SubElement(manifest, element('metadata'))
    XML.SubElement(metadata, element('schema')).text = 'ADL SCORM'
    XML.SubElement(metadata, element('schemaversion')).text = '1.2'
    organizations = XML.SubElement(manifest, element('organizations'), default='KUBIYA_ORGANIZATION')
    organization = XML.SubElement(organizations, element('organization'), identifier='KUBIYA_ORGANIZATION')
    XML.SubElement(organization, element('title')).text = 'קובייה – אקדמיית המוכרים'
    item = XML.SubElement(organization, element('item'), identifier='KUBIYA_LESSON', identifierref='KUBIYA_SCO')
    XML.SubElement(item, element('title')).text = 'מתאימים משחק ללקוח'
    resources = XML.SubElement(manifest, element('resources'))
    resource = XML.SubElement(resources, element('resource'), identifier='KUBIYA_SCO', type='webcontent', href='index.html')
    resource.set(f'{{{SCORM_NAMESPACE}}}scormtype', 'sco')
    # מעבר על המשאבים או מקרי הבדיקה.
    for relative_path in source_paths:
        XML.SubElement(resource, element('file'), href=relative_path)
    XML.indent(manifest, space='  ')
    XML.ElementTree(manifest).write(PACKAGE_ROOT / 'imsmanifest.xml', encoding='utf-8', xml_declaration=True)
    # ביצוע שלב באימות או בבניית התוצר.
    return source_paths

if __name__ == '__main__':
    # שמירת ערך המשמש לשלבי העיבוד הבאים.
    packaged_files = build_package()
    print(f'SCORM package ready: {len(packaged_files)} resources; no duplicate paths or contents.')
