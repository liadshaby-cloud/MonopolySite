# Prepare or validate the following build step.
import ctypes
# Prepare or validate the following build step.
class JavaScript:
 # Prepare or validate the following build step.
 def __init__(self):
  self.api=ctypes.CDLL('/System/Library/Frameworks/JavaScriptCore.framework/JavaScriptCore')
  for name,restype,args in [('JSGlobalContextCreate',ctypes.c_void_p,[ctypes.c_void_p]),('JSStringCreateWithUTF8CString',ctypes.c_void_p,[ctypes.c_char_p]),('JSEvaluateScript',ctypes.c_void_p,[ctypes.c_void_p,ctypes.c_void_p,ctypes.c_void_p,ctypes.c_void_p,ctypes.c_int,ctypes.POINTER(ctypes.c_void_p)]),('JSValueToStringCopy',ctypes.c_void_p,[ctypes.c_void_p,ctypes.c_void_p,ctypes.POINTER(ctypes.c_void_p)]),('JSStringGetMaximumUTF8CStringSize',ctypes.c_size_t,[ctypes.c_void_p]),('JSStringGetUTF8CString',ctypes.c_size_t,[ctypes.c_void_p,ctypes.c_void_p,ctypes.c_size_t])]:
   # Prepare or validate the following build step.
   fn=getattr(self.api,name);fn.restype=restype;fn.argtypes=args
  # Prepare or validate the following build step.
  self.context=self.api.JSGlobalContextCreate(None)
 # Prepare or validate the following build step.
 def evaluate(self,code):
  # Prepare or validate the following build step.
  exception=ctypes.c_void_p();source=self.api.JSStringCreateWithUTF8CString(code.encode())
  # Prepare or validate the following build step.
  value=self.api.JSEvaluateScript(self.context,source,None,None,1,ctypes.byref(exception))
  # Prepare or validate the following build step.
  if exception.value:value=exception.value
  # Prepare or validate the following build step.
  string=self.api.JSValueToStringCopy(self.context,value,None);size=self.api.JSStringGetMaximumUTF8CStringSize(string);buffer=ctypes.create_string_buffer(size);self.api.JSStringGetUTF8CString(string,buffer,size)
  # Prepare or validate the following build step.
  text=buffer.value.decode()
  # Prepare or validate the following build step.
  if exception.value:raise RuntimeError(text)
  # Prepare or validate the following build step.
  return text
