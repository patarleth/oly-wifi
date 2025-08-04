import OlympusCamera from './components/OlympusCamera.js'
import * as fs from 'fs';

const olympusCamera = new OlympusCamera()
/*
olympusCamera.imglist_paths().then( images => {
    images.forEach(element => { console.log(element) }) })
*/
/*
olympusCamera.lastjpg_path().then( image => {
    console.log(`last jpg ${image}`) })
*/
/*
olympusCamera.exif('/DCIM/100OLYMP/P8023410.JPG').then( exifArrayBuffer => {
    exifr.parse(exifArrayBuffer).then( exif => {
        const exifJson = JSON.stringify(exif, null, 2)
        console.log(`last jpg exif \n${exifJson}`)
    })
})
*/
/*
olympusCamera.exifJSON('/DCIM/100OLYMP/P8023410.JPG').then( json => {
    console.log( `last jpg exif \n ${json}`) })
*/
/*
olympusCamera.resizeimg('/DCIM/100OLYMP/P8023410.JPG', 1024).then( arrayBuffer => {
    const filePath = '/Users/patarleth/Pictures/resizedImg.jpg'
    fs.writeFileSync(filePath, Buffer.from(arrayBuffer))
    console.log(`wrote ${filePath}`)
})
*/
/*
olympusCamera.caminfo().then( info => { console.log( `camera info \n${info}`) })
*/
/*
olympusCamera.caminfoJSON().then( infoObj => {
    const info = JSON.stringify(infoObj, null, 2)
    console.log( `camera info as JSON\n${info}`) })
*/
/*
olympusCamera.thumbnail('/DCIM/100OLYMP/P8023410.JPG').then( arrayBuffer => {
    const filePath = '/Users/patarleth/Pictures/thumbImg.jpg'
    fs.writeFileSync(filePath, Buffer.from(arrayBuffer))
    console.log(`wrote thumbnail img ${filePath}`) })
*/
