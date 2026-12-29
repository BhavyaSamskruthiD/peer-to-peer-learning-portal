
module.exports.index = function(req, res) {
    res.send(`
        <html>
        <head>
            <title>Peer to Peer Learning Portal</title>
            <style>
                body {
                    background-color: blue;
                    color: white;
                    font-family: "Brush Script MT", cursive;
                    text-align: center;
                    padding-top: 150px;
                }

                h1 {
                    font-size: 55px;
                }

                h2 {
                    font-size: 40px;
                }

                p {
                    font-size: 30px;
                }
            </style>
        </head>
        <body>
            <h1>Peer to Peer Learning Portal</h1>
            <h2>Welcome to Peer to Peer Learning Portal</h2>
            <p>Learn, Share Knowledge, and Collaborate!</p>
        </body>
        </html>
    `);
};
