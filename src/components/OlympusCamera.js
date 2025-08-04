import exifr from 'exifr';
import * as xml2js from 'xml2js'

function build_qstr_with_params(ip, headers, urlPath, qstrParamDataArray) {
    const url = 'http://' + ip + urlPath
    if(qstrParamDataArray) {
        const paramStr = new URLSearchParams(qstrParamDataArray).toString()
        const paramSep = (url.indexOf('?') > 0) ? '&' : '?'
        return url + paramSep + paramStr
    } else {
        return url;
    }
}

async function get(url, headers, fn) {
    const promise = await fetch(url, headers).then(response => {
        return fn(response)
    });
    return promise    
};

async function camera_get_text(ip, headers, urlPath, qstrParamDataArray) {
    var url = build_qstr_with_params(ip, headers, urlPath, qstrParamDataArray)    
    return get(url, headers, (response) => response.text() )
};

async function camera_get_binary(ip, headers, urlPath, qstrParamDataArray) {
    var url = build_qstr_with_params(ip, headers, urlPath, qstrParamDataArray)    
    const bufPromise = get(url, headers, (response) => response.arrayBuffer())
    return bufPromise
};

export default class OlympusCamera {
    constructor(ip = '192.168.0.10', dir = '/DCIM/100OLYMP', output = '.') {
        this.ip = ip
        this.dir = dir
        this.output = output
        this.headers = { 
            Host: ip,
            'User-Agent': 'OI.Share v2'
        }
    }

    imglist() {
        const urlpath = '/get_imglist.cgi'
        const rawImagelist = camera_get_text(this.ip, this.headers, urlpath, [['DIR', this.dir]]).then( response => {
            const result = response ? response.trim().split('\n') : []
            if( result && result.length > 0 ) {
                return result.slice(1)
            } else {
                return []
            }
        })
        return rawImagelist
    }
    imagepath(imglist_result) {
        var img = imglist_result.split(',')
        // /DCIM/100OLYMP,P8023410.ORF,17475638,0,23298,26982
        return img[0] + '/' + img[1]

    }
    imglist_paths() {
        var promise = this.imglist()
        return promise.then( images => images.map( img => this.imagepath(img) ) )
    }
    lastimglist_path() {
        return this.imglist().then( images => {
            if( images.length > 0 ) {
                return this.imagepath(images[images.length-1])
            } else {
                return null
            }
        })
    }
    lastjpg_path() {
        return this.imglist().then( images => {
            const justJpgs = images.filter((image) => {
                return image.toLowerCase().indexOf(".jpg,") > 0
            })
            if( justJpgs.length > 0 ) {
                return this.imagepath(justJpgs[justJpgs.length-1])
            } else {
                return null
            }
        })
    }

    exif(imagePath) {
        //get_exif.cgi
        const urlpath = '/get_exif.cgi'
        const exifBinaryPromise = camera_get_binary(this.ip, this.headers, urlpath, [['DIR', imagePath]])
        return exifBinaryPromise
    }
    exifObj(imagePath) {
        return this.exif(imagePath).then((exifArrayBuffer)=>{
            const exifObj = exifr.parse(exifArrayBuffer)
            return exifObj
        })
    }
    exifJSON(imagePath) {
        return this.exifObj(imagePath).then((exif) => {
            return JSON.stringify(exif, null, 2)
        })
    }
    resizeimg(imagePath, size) {
        //get_resizeimg.cgi
        //size 1024,1600,1920,2048
        const urlpath = '/get_resizeimg.cgi'
        const binaryPromise = camera_get_binary(this.ip, this.headers, urlpath, 
            [['DIR', imagePath], ['size', size] ])
        return binaryPromise
    }
    caminfo() {
        //get_caminfo.cgi
        const urlpath = '/get_caminfo.cgi'
        return camera_get_text(this.ip, this.headers, urlpath)
    }
    caminfoJSON() {
        const caminfoPromise = this.caminfo().then(xmlstr => {
            const parser = new xml2js.Parser()
            return parser.parseStringPromise(xmlstr)
        })
        return caminfoPromise
    }
    thumbnail(imagePath) {
        //get_thumbnail.cgi
        const urlpath = '/get_thumbnail.cgi'
        const binaryPromise = camera_get_binary(this.ip, this.headers, urlpath, 
            [['DIR', imagePath]])
        return binaryPromise
    }

// not implemented

    connectmode() {
        //get_connectmode
    }
    movplaytime() {
        //get_movplaytime
    }
    rsvimglist() {
        //get_rsvimglist
    }
    screennail() {
        //get_screennail
    }
    movfileinfo() {
        //get_movfileinfo
    }
    camprop() {
        //get_camprop
    }
    activate() {
        //get_activate
    }
    gpsdivunit() {
        //get_gpsdivunit
    }
    unusedcapacity() {
        //get_unusedcapacity
    }
    dcffilenum() {
        //get_dcffilenum
    }
    moviestreaminfo() {
        //get_moviestreaminfo
    }
}
