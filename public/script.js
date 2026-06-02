async function loadFiles(){

const res = await fetch("/files");
const files = await res.json();

let html = "";

files.forEach(file => {

html += `
<div class="file">

<div>
📄 ${file.name}
<br>
<small>${file.size}</small>
</div>

<div>

<a href="${file.url}" target="_blank">
Download
</a>

<button onclick="deleteFile('${file.name}')">
Delete
</button>

</div>

</div>
`;

});

if(files.length === 0){
html = "<p>No files uploaded yet.</p>";
}

document.getElementById("files").innerHTML = html;

}

async function deleteFile(name){

if(!confirm("Delete this file?")){
return;
}

await fetch(
"/delete/" + encodeURIComponent(name),
{
method:"DELETE"
}
);

loadFiles();

}

document
.getElementById("uploadForm")
.addEventListener("submit", async e => {

e.preventDefault();

const formData =
new FormData(e.target);

await fetch("/upload", {
method:"POST",
body:formData
});

e.target.reset();

loadFiles();

});

loadFiles();