export type UserRole = 'doador' | 'receptor' | 'voluntario' | 'admin';

export type Profile = {
  id: string;
  nome: string;
  role: UserRole;
  telefone: string | null;
  organizacao: string | null;
  avatar_url: string | null;
  aceitou_termo_responsabilidade: boolean;
  created_at: string;
};
