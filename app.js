const { S3Client, GetObjectCommand, ListObjectsCommand } = require("@aws-sdk/client-s3");
const s3 = new S3Client({});

async function getObject(bucket, key) {
  const command = new GetObjectCommand({ Bucket: bucket, Key: key });
  await s3.send(command);
}

async function listObjects(bucket) {
  const command = new ListObjectsCommand({ Bucket: bucket });
  await s3.send(command);
}
