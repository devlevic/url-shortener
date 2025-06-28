import type { Request as ExpressRequest } from 'express';

export interface RequestAuthenticated extends ExpressRequest {
  user: {
    id: string;
  };
}

export interface RequestOptionalAuthenticated extends ExpressRequest {
  user: {
    id: string;
  };
}
