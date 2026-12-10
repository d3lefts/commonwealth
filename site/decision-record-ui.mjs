/* Shared UI for local, explicit model exports. No preference or comment data included. */
export function downloadModel(record){
 const blob=new Blob([JSON.stringify(record,null,2)+"\n"],{type:"application/json"});
 const url=URL.createObjectURL(blob),link=document.createElement("a");
 link.href=url;link.download="commonwealth-model-"+record.modelKind+".json";
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
}
