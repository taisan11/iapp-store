import { element, renderToString } from "@shun-shobon/littlexml";
import { app } from "./api.ts";

export function OTAxml(ipaurl: string, appname: string, bundleid: string, bundleversion: string, icon57?: string, icon512?: string) {
    return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
 <key>items</key>
 <array>
  <dict>
   <key>assets</key>
   <array>
    <dict>
     <key>kind</key>
     <string>software-package</string>
     <key>url</key>
     <string>${ipaurl}</string>
    </dict>
    <!-- 不必要 -->
    <dict>
     <key>kind</key>
     <string>display-image</string>
     <key>url</key>
     <string>${icon57}</string>
    </dict>
    <!-- 不必要 -->
    <dict>
     <key>kind</key>
     <string>full-size-image</string>
     <key>url</key>
     <string>${icon512}</string>
    </dict>
   </array>
   <key>metadata</key>
   <dict>
    <key>bundle-identifier</key>
    <string>${bundleid}</string>
    <key>bundle-version</key>
    <string>${bundleversion}</string>
    <key>kind</key>
    <string>software</string>
    <key>platform-identifier</key>
    <string>com.apple.platform.iphoneos</string>
    <key>title</key>
    <string>${appname}</string>
   </dict>
  </dict>
 </array>
</dict>
</plist>`
}