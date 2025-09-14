import type { Request as ExpressRequest } from 'express';

export interface UserTokenProps {
  id: string;
}

export interface RequestAuthenticated extends ExpressRequest {
  user: UserTokenProps;
}

export interface RequestOptionalAuthenticated extends ExpressRequest {
  user: UserTokenProps | null;
}
