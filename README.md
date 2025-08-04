# olympus camera wifi lib

Trivial 'fetch' based module to interact with olympus camera .cgi

Yes this is terrible code without tests. Wrote it to play with the cams server :)

## how to use

1. connect your computer to the camera's wifi
2. verify you are connected by curling - 'http://192.168.0.10/get_caminfo.cgi' 
    If connected, it should print some xml 
```xml
<?xml version="1.0"?>
<caminfo>
<model>E-M5MarkIII</model>
<MISOAExpComp>available</MISOAExpComp>
<HighResolutionSoundPlay>notavailable</HighResolutionSoundPlay>
<SerialNumberList>
<Serial1>BJ8XXXXXX</Serial1>
<Serial2>03GXXXXXX</Serial2>
</SerialNumberList>
<GetImageScreennailSupport>available</GetImageScreennailSupport>
<GetRawImageSupport>available</GetRawImageSupport>
<WifiWakeupAtUdpStop>need</WifiWakeupAtUdpStop>
</caminfo>
```
3. npm install this simple lib and run index.js, which will print that xml as json cuz who really likes XML.
4. npm run caminfo


