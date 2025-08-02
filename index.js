import express from "express";
import bodyParser from "body-parser";
import pg from "pg";


const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "myWorld",
  password: "Shubhi1234",
  port: 5432,
});

db.connect();

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", async (req, res) => {
  const result = await db.query("SELECT country_code FROM visited_countries");
  let countries = [];
  result.rows.forEach((country) => {
    countries.push(country.country_code);
  });
  console.log(result.rows);
  res.render("index.ejs", { countries: countries, total: countries.length });
  //Write your code here.
});

app.post("/add",async (req,res)=>{
    const country = req.body.country;

    const result = await db.query(
      "SELECT country_code, country_name FROM countries WHERE country_name = $1",
      [country]
    );
      const data = result.rows[0];
      const country_code = data.country_code;
      console.log(country_code);
    db.query("insert into visited_countries(country_code)  values ($1)",
     [country_code]);
    const result2 = await db.query("SELECT country_code FROM visited_countries");
    let countries = [];
    result2.rows.forEach((country) => {
    countries.push(country.country_code);
  });

  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
