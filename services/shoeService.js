const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getAllShoes = async () => {
  return await prisma.shoe.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });
};

const createShoe = async (name, brand) => {
  return await prisma.shoe.create({
    data: {
      name,
      brand,
    },
  });
};

const deleteShoe = async (id) => {
  return await prisma.shoe.delete({
    where: {
      id,
    },
  });
};

const getShoeById = async (id) => {
  return await prisma.shoe.findUnique({
    where: {
      id,
    },
  });
};

module.exports = {
  getAllShoes,
  createShoe,
  deleteShoe,
  getShoeById,
};
