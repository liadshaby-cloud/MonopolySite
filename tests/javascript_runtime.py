# ייבוא התלות המשמשת לפעולת הבנייה או הבדיקה.
import ctypes
# הגדרת רכיב הבדיקה ואחריותו.
class JavaScript:
 # הגדרת פעולת עזר לבנייה או לבדיקת תקינות.
 def __init__(self):
  self.api=ctypes.CDLL('/System/Library/Frameworks/JavaScriptCore.framework/JavaScriptCore')
  for name,restype,args in [('JSGlobalContextCreate',ctypes.c_void_p,[ctypes.c_void_p]),('JSStringCreateWithUTF8CString',ctypes.c_void_p,[ctypes.c_char_p]),('JSEvaluateScript',ctypes.c_void_p,[ctypes.c_void_p,ctypes.c_void_p,ctypes.c_void_p,ctypes.c_void_p,ctypes.c_int,ctypes.POINTER(ctypes.c_void_p)]),('JSValueToStringCopy',ctypes.c_void_p,[ctypes.c_void_p,ctypes.c_void_p,ctypes.POINTER(ctypes.c_void_p)]),('JSStringGetMaximumUTF8CStringSize',ctypes.c_size_t,[ctypes.c_void_p]),('JSStringGetUTF8CString',ctypes.c_size_t,[ctypes.c_void_p,ctypes.c_void_p,ctypes.c_size_t])]:
   # שמירת ערך המשמש לשלבי העיבוד הבאים.
   fn=getattr(self.api,name);fn.restype=restype;fn.argtypes=args
  # שמירת ערך המשמש לשלבי העיבוד הבאים.
  self.context=self.api.JSGlobalContextCreate(None)
 # הגדרת פעולת עזר לבנייה או לבדיקת תקינות.
 def evaluate(self,code):
  # שמירת ערך המשמש לשלבי העיבוד הבאים.
  exception=ctypes.c_void_p();source=self.api.JSStringCreateWithUTF8CString(code.encode())
  # שמירת ערך המשמש לשלבי העיבוד הבאים.
  value=self.api.JSEvaluateScript(self.context,source,None,None,1,ctypes.byref(exception))
  # בחירת הפעולה לפי התנאי הנוכחי.
  if exception.value:value=exception.value
  # שמירת ערך המשמש לשלבי העיבוד הבאים.
  string=self.api.JSValueToStringCopy(self.context,value,None);size=self.api.JSStringGetMaximumUTF8CStringSize(string);buffer=ctypes.create_string_buffer(size);self.api.JSStringGetUTF8CString(string,buffer,size)
  # שמירת ערך המשמש לשלבי העיבוד הבאים.
  text=buffer.value.decode()
  # בחירת הפעולה לפי התנאי הנוכחי.
  if exception.value:raise RuntimeError(text)
  # ביצוע שלב באימות או בבניית התוצר.
  return text
