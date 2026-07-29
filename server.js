const express = require("express");
const database = require("./database");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/student", (req, res) => {
    const firstname = req.body.firstname;
    const lastname = req.body.lastname;

    const sql = `INSERT INTO students(firstname, lastname) VALUES (?, ?)`;
    database.query(sql, [firstname, lastname], (err, result) => {
        if (err) {
            console.log("Error:", err);
            return res.status(500).send("Error");
        }
        res.send("Student Data Saved");
    });
});

app.get("/student", (req, res) => {
    const sql = "SELECT * FROM students";
    database.query(sql, (err, rows) => {
        if (err) {
            console.log("Error:", err);
            return res.status(500).send("Error");
        }
        res.json(rows);
    });
});

app.put("/student/:id", (req, res) => {
    const id = req.params.id;
    const firstname = req.body.firstname;
    const lastname = req.body.lastname;

    const sql = "UPDATE students SET firstname=?, lastname=? WHERE id=?";
    database.query(sql, [firstname, lastname, id], (err, result) => {
        if (err) {
            console.log("Error:", err);
            return res.status(500).send(err);
        }
        res.send("Update successfully");
    });
});

app.delete("/student/:id", (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM students WHERE id=?";
    database.query(sql, [id], (err, result) => {
        if (err) {
            console.log("Error:", err);
            return res.status(500).send(err);
        }
        res.send("Delete successfully");
    });
});

app.listen(3000, () => {
    console.log("Server started on http://localhost:3000");
});
