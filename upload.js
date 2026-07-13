    <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
    <script src="upload.js"></script>
document.getElementById("extractBtn").addEventListener("click", async () => {
    const fileInput = document.getElementById("zipFile");
    if (fileInput.files.length === 0) {
        alert("Please select a SCORM zip.");
        return;
    }
    const file = fileInput.files[0];
    try {
        const zip = await JSZip.loadAsync(file);
        const output = document.getElementById("output");
        output.innerHTML = "<h3>Files in Package</h3>";
        let manifestFound = false;
        for (const filename of Object.keys(zip.files)) {
            output.innerHTML += filename + "<br>";
            if (filename.endsWith("imsmanifest.xml")) {
                manifestFound = true;
            }
        }
        if (manifestFound) {
            output.innerHTML += "<br><b>✓ Valid SCORM package (imsmanifest.xml found)</b>";
        } else {
            output.innerHTML += "<br><b>✗ imsmanifest.xml not found</b>";
        }
    } catch (e) {
        console.error(e);
        alert("Invalid ZIP file");
    }
});
