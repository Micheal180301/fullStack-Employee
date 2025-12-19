const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');
const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL, // например: "file:./prisma/dev.db"
});

const prisma = new PrismaClient({ adapter });

const auth = async (req, res, next) => {
  // с помощью этой мидлвар функуии мы делаем приватный роут для функции current
  try {
    let token = req.headers.authorization?.split(' ')[1]; //в хедорах есть токен но он запсиан как Bearer и дальше сам токен, поэтому мы разделяем его на две части и берем втрую часть, сам токен

    const secret = process.env.JWT_SECRET;

    const dacoded = jwt.verify(token, secret); // декодируем токен ключем, и  узнаем инфу о пользователи котрая в токене была зашифрована(в данном случае это id)

    const user = await prisma.user.findUnique({ where: { id: dacoded.id } }); // ищнм в базе юзера с таким id

    req.user = user; // добавляем юзера чтобы дальше им можно было воспользоваться

    next();
  } catch (error) {
    res.status(401).json({ message: 'Не авторизован' });
  }
};

module.exports = {
  auth,
};
