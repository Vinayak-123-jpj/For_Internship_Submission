const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

// Save form submissions
app.post("/submit", (req, res) => {
  const newSubmission = req.body;

  const data = fs.readFileSync("submissions.json", "utf8");

  const submissions = JSON.parse(data);

  submissions.push(newSubmission);

  fs.writeFileSync("submissions.json", JSON.stringify(submissions, null, 2));

  console.log("Saved Successfully");
  console.log(newSubmission);

  res.json({
    success: true,
    message: "Form submitted successfully",
  });
});

// View all submissions
app.get("/submissions", (req, res) => {
  const data = fs.readFileSync("submissions.json", "utf8");

  const submissions = JSON.parse(data);

  let html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>All Submissions</title>

            <style>

                body{
                    font-family: Arial, sans-serif;
                    background:#f4f7fc;
                    padding:30px;
                }

                h1{
                    text-align:center;
                    color:#2563eb;
                }

                table{
                    width:100%;
                    border-collapse:collapse;
                    background:white;
                    margin-top:20px;
                }

                th,
                td{
                    border:1px solid #ddd;
                    padding:12px;
                    text-align:left;
                }

                th{
                    background:#2563eb;
                    color:white;
                }

                tr:nth-child(even){
                    background:#f9f9f9;
                }

            </style>

        </head>

        <body>
           <a href="/" style="
display:inline-block;
margin-bottom:20px;
padding:10px 20px;
background:#2563eb;
color:white;
text-decoration:none;
border-radius:5px;
">
← Back to Form
</a>
            <h1>All Form Submissions</h1>

            <table>

                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Message</th>
                </tr>
    `;

  submissions.forEach((item) => {
    html += `
            <tr>
                <td>${item.name}</td>
                <td>${item.email}</td>
                <td>${item.message}</td>
            </tr>
        `;
  });

  html += `
            </table>

        </body>
        </html>
    `;

  res.send(html);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
