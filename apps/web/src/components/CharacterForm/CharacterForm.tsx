import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  accountTypes,
  characterSchema,
  defaultCharacter,
  goals,
  playStyles,
  vocations,
  type CharacterProfile,
} from '../../domain/character';
import './CharacterForm.scss';

interface CharacterFormProps {
  onSubmit: (profile: CharacterProfile) => void;
}

const labels = {
  vocation: 'Vocacao',
  accountType: 'Tipo de conta',
  playStyle: 'Estilo de jogo',
  goal: 'Objetivo',
};

export function CharacterForm({ onSubmit }: CharacterFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CharacterProfile>({
    resolver: zodResolver(characterSchema),
    defaultValues: defaultCharacter,
  });

  const selects = [
    { name: 'vocation', options: vocations },
    { name: 'accountType', options: accountTypes },
    { name: 'playStyle', options: playStyles },
    { name: 'goal', options: goals },
  ] as const;

  return (
    <form className="character-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="character-form__heading">
        <span>01</span>
        <div>
          <h2>Seu personagem</h2>
          <p>Defina o ponto de partida da jornada.</p>
        </div>
      </div>

      <div className="character-form__grid">
        <label>
          Nome do personagem
          <input {...register('name')} aria-invalid={Boolean(errors.name)} />
          {errors.name && <small>{errors.name.message}</small>}
        </label>
        <label>
          Mundo
          <input {...register('world')} aria-invalid={Boolean(errors.world)} />
          {errors.world && <small>{errors.world.message}</small>}
        </label>
        <label>
          Level
          <input type="number" min="8" {...register('level', { valueAsNumber: true })} aria-invalid={Boolean(errors.level)} />
          {errors.level && <small>{errors.level.message}</small>}
        </label>
        {selects.map(({ name, options }) => (
          <label key={name}>
            {labels[name]}
            <select {...register(name)}>
              {options.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
        ))}
      </div>

      <button type="submit" disabled={isSubmitting}>Gerar meu caminho <span aria-hidden="true">→</span></button>
    </form>
  );
}
