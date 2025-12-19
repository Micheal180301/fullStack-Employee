const { PrismaClient } = require('@prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');
const { token } = require('morgan');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL, // например: "file:./prisma/dev.db"
});

const prisma = new PrismaClient({ adapter });

/**
 * @route POST /api/user/login
 * @desc логин
 * @access Public
 */

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: 'Пожалуйста заполните обязательные поля' });
    }

    const user = await prisma.user.findFirst({ where: { email: email } });

    const isPasswordCorrect =
      user && (await bcrypt.compare(password, user.password));

    const secret = process.env.JWT_SECRET;

    if (user && isPasswordCorrect && secret) {
      res.status(200).json({
        id: user.id,
        email: user.email,
        name: user.name,
        token: jwt.sign({ id: user.id }, secret, { expiresIn: '30d' }), // это значит что мы шифруем id юзера, ключем secret, и срок через котрый этот токен просрочится будет 30 дней, но обычноо чтавят 15мин-1час
      });
    } else {
      return res
        .status(400)
        .json({ message: 'Неверно введен логин или пароль' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Что-то пошло не так' });
  }
};

/**
 * @route POST /api/user/register
 * @desc Регистрация
 * @access Public
 */

const register = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res
        .status(400)
        .json({ message: 'Пожалуйста заполните обязательные поля' });
    }

    const registeredUser = await prisma.user.findFirst({
      where: { email: email },
    });

    if (registeredUser) {
      return res
        .status(400)
        .json({ message: 'Пользователь с таким mail уже существует' });
    }

    const salt = await bcrypt.genSalt(10); // сложность алгоритма 2^10 степени = 1024
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await prisma.user.create({
      data: {
        email: email,
        name: name,
        password: hashedPassword,
      },
    });

    const secret = process.env.JWT_SECRET; // строка котрой будут шифровать данные на сервере и превращаться в токены лежит в .env

    if (user && secret) {
      return res.status(201).json({
        // 201 значит было успешно что то создано на сервере
        id: user.id,
        email: user.email,
        name: user.name,
        token: jwt.sign({ id: user.id }, secret, { expiresIn: '30d' }), // это значит что мы шифруем id юзера, ключем secret, и срок через котрый этот токен просрочится будет 30 дней, но обычноо чтавят 15мин-1час
      });
    } else {
      return res
        .status(400)
        .json({ message: 'Не  удалось создать пользователя' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Что-то пошло не так' });
  }
};

/**
 * @route GET /api/user/current
 * @desc Текущщий пользователь
 * @access Private
 */

const current = async (req, res) => {
  return res.status(200).json(req.user); // возвращаем user  которого добавили в миделваре
};

module.exports = { login, register, current };
