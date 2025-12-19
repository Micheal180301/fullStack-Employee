const { PrismaClient } = require('@prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL, // например: "file:./prisma/dev.db"
});

const prisma = new PrismaClient({ adapter });

/**
 * @route GET /api/employees/
 * @desc получить все сотрудников
 * @access Private
 */
const all = async (req, res) => {
  try {
    const employees = await prisma.employee.findMany();
    res.status(200).json(employees);
  } catch (error) {
    res.status(400).json({ message: 'Неудалось получить сотрудников' });
  }
};

/**
 * @route POST /api/employees/add
 * @desc Создать сотрудника
 * @access Private
 */

const add = async (req, res) => {
  console.log('Пришедшие данные:', req.body);
  try {
    const data = req.body;

    if (!data.firstName || !data.lastName || !data.address || !data.age) {
      return res.status(400).json({ message: 'не все поля заполнены' }); // статус 400(ошибка не строне клиента)
    }

    // await prisma.user.update({
    //   where: { id: req.user.id }, // where это условие(мы ищщем сотрудника у котрого id совпадает с тем что мы запсали в body еще на этапе мидлвар)
    //   data: { createdEmployee: { create: data } }, //data(это то значит что мы что то записыввем) и добваляем ему сотрудника
    // });

    const employee = await prisma.employee.create({
      // создаем нового сотрудника
      data: {
        ...data, // спредим дату
        userId: req.user.id, // и записывем id юзера владеющего этим сотрудником
      },
    });

    return res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({ message: 'Что-то пошло не так' }); // статус 500(ошибка не строне сервера)
  }
};

/**
 * @route POST /api/employees/remove/:id
 * @desc Удалить сотрудника
 * @access Private
 */

const remove = async (req, res) => {
  const { id } = req.body;
  try {
    await prisma.employee.delete({ where: { id: id } });
    res.status(204).json('OK'); // статус 204 используется при удалении или изменении
  } catch (error) {
    return res.status(500).json({ message: 'Что-то пошло не так' });
  }
};

/**
 * @route PUT /api/employees/eddit/:id
 * @desc Редактирвоать данные о соруднике
 * @access Private
 */

const eddit = async (req, res) => {
  const data = req.body;

  const id = data.id;

  try {
    await prisma.employee.update({ where: { id: id }, data: data });

    res.status(204).json('OK');
  } catch (error) {
    return res.status(500).json({ message: 'Что-то пошло не так' });
  }
};

/**
 * @route GET /api/employees/:id
 * @desc Запросить данные
 * @access Private
 */

const employee = async (req, res) => {
  const { id } = req.params; // из параметров

  try {
    const employee = await prisma.employee.findUnique({ where: { id: id } }); // findUnique для того чтобы найти конкретно

    res.status(200).json(employee);
  } catch (error) {
    return res.status(500).json({ message: 'Что-то пошло не так' });
  }
};

module.exports = {
  all,
  add,
  remove,
  eddit,
  employee,
};
