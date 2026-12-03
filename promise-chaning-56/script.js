const loadScript = (src) => {
  return new Promise((resolve, reject) => {
    let script = document.createElement("script"); // "createElement" was misspelled as "cereatEliment"
    script.type = "text/javascript";
    script.src = src;
    document.body.appendChild(script);
    script.onload = () => {
      resolve("script has been loaded");
    };
    script.onerror = () => {
      reject(0);
    };
  });
};

let p1 = loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"); // Corrected the method name to "loadScript"
p1.then((value) => {
  console.log(value);
}).catch((erroe) => {
  console.log("we are sorry but we are having problems loading src")
})
