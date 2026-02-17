# Start DevPod - API
docker run -it `
  --name devpod-api `
  -v "C:\Users\dimaz\playground\devpods\api:/workspace" `
  -p 3000:3000 `
  devpod-image