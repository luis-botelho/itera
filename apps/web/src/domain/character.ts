import { z } from 'zod';

export const vocations = ['Knight', 'Paladin', 'Sorcerer', 'Druid', 'Monk'] as const;
export const accountTypes = ['Free Account', 'Premium Account'] as const;
export const playStyles = ['Solo', 'Duo', 'Party'] as const;
export const goals = ['XP', 'Lucro', 'Tasks', 'Bestiario', 'Explorar'] as const;

export type Vocation = (typeof vocations)[number];
export type AccountType = (typeof accountTypes)[number];
export type PlayStyle = (typeof playStyles)[number];
export type Goal = (typeof goals)[number];

export const characterSchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome do personagem.'),
  world: z.string().trim().min(1, 'Informe o mundo.'),
  vocation: z.enum(vocations),
  level: z.number({ error: 'Informe um level valido.' }).int('Use um level inteiro.').min(8, 'O level minimo e 8.'),
  accountType: z.enum(accountTypes),
  playStyle: z.enum(playStyles),
  goal: z.enum(goals),
});

export type CharacterProfile = z.infer<typeof characterSchema>;

export const defaultCharacter: CharacterProfile = {
  name: 'Knight Exemplo',
  world: 'Yonabra',
  vocation: 'Knight',
  level: 50,
  accountType: 'Premium Account',
  playStyle: 'Solo',
  goal: 'XP',
};
