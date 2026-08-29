const { S3Client, DeleteObjectCommand, GetObjectCommand } = require("@aws-sdk/client-s3");
const s3 = new S3Client({});
new GetObjectCommand({ Bucket: "x", Key: "y" });
new DeleteObjectCommand({ Bucket: "x", Key: "y" });
