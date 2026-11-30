import { z } from 'zod';

const senha = z
  .string()
  .min(8, 'Mínimo 8 caracteres')
  .regex(/[A-Z]/, 'Falta maiúscula')
  .regex(/[0-9]/, 'Falta número');

for (const v of ['abc', 'Abcdefg1']) {
  const r = senha.safeParse(v);
  console.log(v, r.success ? 'OK' : r.error.issues.map((i) => i.message));
}
const user = z.object({
  nome: z.string().min(3, 'Mínimo 3 letras'),
  email: z.email('E-mail inválido'),
  idade: z.number().min(18).max(65),
  bio: z.string().optional(),
});

// bio é opcional: pode faltar
console.log(
  user.safeParse({ nome: 'Ana', email: 'a@a.com', idade: 30 }).success,
);
// z.infer: o tipo existe só na compilação (TypeScript)
