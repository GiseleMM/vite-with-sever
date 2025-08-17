//estructura de projecto con vite con carpete server dentro
- primero crear projecto frontend con vite create  VIte con vainilla y typescript
- crear carpeta server 
- crear servidor con express  y configurar para que retornes los archivos de la carpeta dist de l proyecto frontend ya build
```ts
import express from "express";
import cors from "cors";
const app=express();
app.use(cors());
app.use(express.static(process.cwd()+"/dist")); //process.cwd me da la carpeta del proyecto

app.listen(8888,()=>console.log("sever run port 8888"));
```
- modificar el package.json , los script con:
```
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "dev:server":"tsx server/index.ts" ejecuta server y sirve archivo 
  },
```

