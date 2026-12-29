
module.exports.index = function(req, res) {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Peer to Peer Learning Portal</title>

            <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap" rel="stylesheet">

            <style>
                body {
                    background-color: #5B9BD5;
                    color: white;
                    font-family: 'Caveat', cursive;
                    text-align: left;
                    padding: 40px;
                }

                h1 {
                    font-size: 65px;
                    font-weight: 700;
                }

                h2 {
                    font-size: 45px;
                    font-weight: 500;
                }

                p {
                    font-size: 32px;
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
