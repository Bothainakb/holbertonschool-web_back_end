const http = require('http');
const fs = require('fs');

const database = process.argv[2];

const app = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  if (req.url === '/') {
    res.end('Hello Holberton School!');
  } else if (req.url === '/students') {
    res.write('This is the list of our students\n');

    fs.readFile(database || '', 'utf8', (error, data) => {
      if (error) {
        res.end('Cannot load the database');
        return;
      }

      const students = data
        .trim()
        .split('\n')
        .slice(1)
        .filter((line) => line.trim() !== '');

      const fields = {};

      students.forEach((student) => {
        const [firstName, , , field] = student.split(',');

        if (!fields[field]) {
          fields[field] = [];
        }

        fields[field].push(firstName);
      });

      let output = `Number of students: ${students.length}\n`;

      Object.entries(fields).forEach(([field, names]) => {
        output += `Number of students in ${field}: ${names.length}. List: ${names.join(', ')}\n`;
      });

      res.end(output.trimEnd());
    });
  } else {
    res.end('Not Found');
  }
});

app.listen(1245);

module.exports = app;
