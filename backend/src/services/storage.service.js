const ImageKit= require("imagekit");
require("dotenv").config();

const imagekit= new ImageKit({
    publicKey:process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint:process.env.IMAGEKIT_URL_ENDPOINT

});

async function uploadFile(file,fileName){
    const result= await imagekit.upload({
        file:file, // this is the buffer the multer has stored in req.file
        fileName: fileName
    });

    return result;
    //ImgageKit.upload() return a promise 
    // if the promise resolves it returns an object having the url as well
    // if the promise fails it returns an error
    // result will either be an error or will the url 
    // Your uploadFile() function is responsible for sending the actual file from your backend to ImageKit's cloud storage.

}

module.exports={
    uploadFile
}