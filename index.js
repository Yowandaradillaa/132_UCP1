const express = require('express');
const app = express();
const port = 3001;
const db = require('./models');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.listen(port, () => {
    console.log(`Server started on port 3001`);
});

db.sequelize.sync()
  .then((result) => {
    app.listen(3001, () => {
      console.log('Server started on port 3001');
    });
  })
  .catch((err) => {
    console.log(err);
  });

  app.post('/Hotel', async (req, res) => {
  const data = req.body;
  try {
    const hotel = await db.Hotel.create(data);
    res.send(hotel);
  } catch (error) {
    res.send({ message: error.message });
  }
});

    app.get('/Hotel', async (req, res) => {
    try {
        const hotel = await db.Hotel.findAll();
        res.send(hotel);
    } catch (error) {
        res.send({ message: error.message });
    }
});

app.put('/Hotel/:id', async (req, res) => {
    const id = req.params.id;
    const data = req.body;

    try {
        const hotel = await db.Hootel.findByPk(id);

        if (!hotel) {
            return res.status(404).send({ message: 'Hotel not found' });
        }

        await hotel.update(data);
        res.send({ message: 'Hotel updated successfully' });

    } catch (error) {
        res.send({ message: error.message });
    }
});


app.delete('/Hotel/:id', async (req, res) => {
    const id = req.params.id;

    try {
        const hotel = await db.Hotel.findByPk(id);

        if (!hotel) {
            return res.status(404).send({ message: 'Hotel not found' });
        }

        await hotel.destroy();
        res.send({ message: 'Hotel deleted successfully' });

    } catch (error) {
        res.send({ message: error.message });
    }
});


app.delete('/Hotel/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const hotel = await db.Hotel.findByPk(id);
        if (!hotel) {
            return res.status(404).send({ message: 'Hotel not found' });
        }
        await hotel.destroy();
        res.send({message: 'Hotel deleted successfully'});
    } catch (error) {
        res.status(500).send(err);
    }
});