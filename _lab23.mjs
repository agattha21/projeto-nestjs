import mongoose from 'mongoose';
import { ProdutoSchema } from './dist/produtos/schemas/produto.schema.js';

await mongoose.connect('mongodb://localhost:27017/lab-aula23b');
const Produto = mongoose.model('Produto', ProdutoSchema);
await Produto.deleteMany({});
const { _id } = await Produto.create({
  nome: 'Torno',
  preco: 100,
  categoria: 'EPI',
  estoque: 10,
});

const a = await Produto.findByIdAndUpdate(_id, { $set: { preco: 200 } });
console.log('sem opcao -> preco devolvido:', a.preco);
const b = await Produto.findByIdAndUpdate(
  _id,
  { $set: { preco: 300 } },
  { returnDocument: 'after' },
);
console.log('after -> preco devolvido:', b.preco);
const c = await Produto.findByIdAndUpdate(_id, { $set: { preco: -1 } });
console.log('sem runValidators gravou:', (await Produto.findById(_id)).preco);

try {
  await Produto.findByIdAndUpdate(
    _id,
    { $set: { preco: -1 } },
    { runValidators: true },
  );
} catch (e) {
  console.log('com runValidators:', e.message);
}
const e = await Produto.findByIdAndUpdate(
  _id,
  { $inc: { estoque: -3 } },
  { returnDocument: 'after' },
);
console.log('$inc -3 -> estoque:', e.estoque);

await mongoose.connection.dropDatabase();
await mongoose.disconnect();
