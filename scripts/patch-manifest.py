import sys
p='android/app/src/main/AndroidManifest.xml'
s=open(p,encoding='utf-8').read()
perm=''
for n in ['android.permission.CAMERA','android.permission.USE_BIOMETRIC']:
    if n not in s:
        perm+='<uses-permission android:name="'+n+'" />\n    '
if 'android.hardware.camera' not in s:
    perm+='<uses-feature android:name="android.hardware.camera" android:required="false" />\n    '
if perm:
    i=s.index('<application')
    s=s[:i]+perm+s[i:]
if 'application/pdf' not in s:
    f='''
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="content" android:mimeType="application/pdf" />
                <data android:scheme="file" android:mimeType="application/pdf" />
            </intent-filter>
'''
    i=s.index('</activity>')
    s=s[:i]+f+'        '+s[i:]
open(p,'w',encoding='utf-8').write(s)
print('manifest patched')
