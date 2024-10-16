const express = require('express');
const mongoose = require('mongoose');
const { GridFSBucket } = require('mongodb')
const CloudConvert = require('cloudconvert');
const fs = require('fs');
const path = require('path');
const multer = require('multer')
const cors = require('cors')
const { Document } = require('../src/Schema/DocumentSchema'); // Adjust the path as necessary

// const router = express.Router();
const app = express();
app.use(cors())

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/document-upload',
  { useNewUrlParser: true, useUnifiedTopology: true }).then(() => {
   console.log('Connected to MongoDB');
 }).catch(err => {
   console.error(err);
 });


 const mongoose = require('mongoose');



mongoose.connection.once('open', () => {
  gfs = new GridFSBucket(mongoose.connection.db, {
    bucketName: 'documents'
  });
});

// Setup Multer to store files in memory
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Create a GridFS bucket for storing files in MongoDB
const gfs = new GridFSBucket(mongoose.connection.db, { bucketName: 'documents' });

// POST route for uploading documents
app.post('/api/upload', upload.single('file-input'), (req, res) => {
  const { description, title, authorId, authorName, backgroundColor } = req.body;

  if (!req.file || !description || !title || !authorId || !authorName) {
    return res.status(400).send('File, description, title, authorId, and authorName are required.');
  }

  // Start the GridFS upload stream
  const uploadStream = gfs.openUploadStream(req.file.originalname, {
    contentType: req.file.mimetype,
    metadata: { description }
  });

  // Pipe the file data from the buffer to GridFS
  uploadStream.end(req.file.buffer);

  // Handle the 'finish' event when the file has been successfully stored
  uploadStream.on('finish', async (file) => {
    try {
      // Construct the file URL for accessing the document later
      const fileUrl = `/api/documents/${file._id}`;

      // Create a new document in the Document collection
      const newDocument = new Document({
        title,
        authorId,
        authorName,
        image: '', // You can set this later if needed
        fileUrl, // URL to the uploaded document in GridFS
        backgroundColor, // Color chosen by the publisher
        uploadedAt: new Date(),
        comments: [], // Empty comments initially
        contributions: [], // Empty contributions initially
      });

      // Save the document metadata to MongoDB
      await newDocument.save();

      res.status(200).send('Document uploaded and metadata saved successfully');
    } catch (err) {
      console.error('Error saving document metadata:', err);
      res.status(500).send('Error saving document metadata.');
    }
  });

  // Handle errors in file upload
  uploadStream.on('error', (err) => {
    console.error('Error uploading document:', err);
    res.status(500).send('Error uploading document.');
  });
});


app.get('/api/documents/:id', (req, res) => {
  const documentId = new mongoose.Types.ObjectId(req.params.id);
  
  gfs.find({ _id: documentId }).toArray((err, files) => {
    if (!files || files.length === 0) {
      return res.status(404).json({ error: 'No document found' });
    }

    gfs.openDownloadStream(documentId).pipe(res);
  });
});



  const upload1 = multer({dest: "uploads/"})
  const download1 = multer({dest: "converted.pdf/"})
app.post('/api/convert-to-pdf', upload1.single('file'), async (req, res) => {
   try {
     const inputFilePath = req.file.path;
     await convertToPDF(inputFilePath);
 
     // Respond with the PDF file or a link to download
     res.download('converted.pdf');
   } catch (error) {
     res.status(500).send('Error converting file');
     console.log(`Error: ${error.message}`)
   }
 });
 
 const key = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNjBhMWU1OTQ2MGEzMTIwYTYwNDY1N2E1MjBlYTk1OTMzM2M5MWY5N2JmOTYyZWNhNDI2NmMyOThmNmZlNzQ2NzJkZTJiOWEyNGE4MjIxNWQiLCJpYXQiOjE3MjYxNDI0NzUuNzU3MTc5LCJuYmYiOjE3MjYxNDI0NzUuNzU3MTgsImV4cCI6NDg4MTgxNjA3NS43NTM0MTYsInN1YiI6IjY5NTY2MDExIiwic2NvcGVzIjpbInRhc2sud3JpdGUiLCJ0YXNrLnJlYWQiLCJ3ZWJob29rLndyaXRlIiwid2ViaG9vay5yZWFkIiwicHJlc2V0LndyaXRlIiwicHJlc2V0LnJlYWQiXX0.VQD4wTinK8p47OZJB0uUvUjVVZvhPGDzxh30NpdYoYIM4FOQXs_vKcU56i3m_PNRDhbtw3o3rmE0M7f6AtmZepB94UomK_l6eKRcSf1jsOIsiXZjtGv3pf2Xs81GGzwkOrhyxCvmDHD5RKKGZvUkmELQqVbNtgjqd0W5PVoPhIdEwWdbRRmN_60n8CVr50KMsHSTlmd7V8c5sILcmDuaaQb31rqOxHO7DGMXKvGpqaTnfWE16dBlMYKFQTEuxNSN1aL9XtQRDVJOM-4l-Eckt8x50xHFDyif3YlL7puONefuBUCxB7a1tFilZ_1lPG7SoJdtz69L0QfOJAa-BVTBtok4dEyZIUbEaUkyKQWd60QuOad6UXliCDi8ecmK4MSeB1YPKbAhorC0fwZuzAntPy4peRu8WcgvVS4zt7qmv-gU0UzQFQWtEVYe7VuGHFYl8kqoVogQhKMiNnpS38RqdoRChBOb5OhnV00uRw6zffRd34a6OKLFlnqvbUpcQjYieJGzVTPLx55qRuSyqtvElwyHym6svl_J-KRryfA_cPJXl-eNxvHUBdEfiUbKpyrhCvb4FKDjJg4-5jAuYK5W-2OEyKxzs3AhyNEYTBHVPRQ3F_ppNEuXMYucNiZxwt71g8UN3gWdy80HS6rD1zicYUoIxetDovCKMQzvtFy_b6g'
 const cloudconvert = new CloudConvert(key);
 
 // Ensure the converted folder exists
 const convertedFolder = path.join(__dirname, 'converted');
 if (!fs.existsSync(convertedFolder)) {
   fs.mkdirSync(convertedFolder);
 }
 async function convertToPDF(inputFilePath) {
   try {
     // Upload the file to CloudConvert
     const upload = await cloudconvert.jobs.create({
       "tasks": {
         "import-1": {
           "operation": "import/url",
           "url": `file://${inputFilePath}`
         },
         "convert-1": {
           "operation": "convert",
           "input": "import-1",
           "output_format": "pdf"
         },
         "export-1": {
           "operation": "export/url",
           "input": "convert-1"
         }
       }
     });
 
     // Wait for the conversion to complete
     const jobId = upload.id;
     const result = await cloudconvert.jobs.wait(jobId);
 
     // Download the converted PDF
     const file = result.tasks.find(task => task.name === 'export-1');
     const response = await cloudconvert.download(file.result.files[0].url);
 
     // Write the PDF to the "converted" folder
     const pdfPath = path.join(convertedFolder, 'converted.pdf');
     fs.writeFileSync(pdfPath, response);
     console.log('Conversion successful!');
   } catch (error) {
     console.error('Error during conversion:', error);
   }
 }

app.listen(3500, () => {
  console.log('Server is running on port 3500');
});

