import { Observable } from "rxjs";

export interface Patient {
  id: string;
  name?: {
    family: string;
    given: string[];
  };
  gender?: string;
  birthDate?: string;
  condition?: Observable<string | null>;
}
