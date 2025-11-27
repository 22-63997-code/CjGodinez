const http = require("http");
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.write("<b> Christian Jay Godinez </b>",
        "<b> BSIT BA 4102 </b>",
        "<b> The lion does not concern himself with the opinions of sheep. </b>"
    );
    res.end();
});
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});