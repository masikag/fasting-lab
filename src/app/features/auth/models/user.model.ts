export interface User {
  id: number;
  name: string;
  email: string;
}

// povezave:

// User	1 : 1	UserSettings	    Uporabnik ima svoje nastavitve.
// User	1 : N	FastSession	        Uporabnik ima več sej.
// User	1 : N	Metric	            Uporabnik lahko ustvari več lastnih metrik.
// User	1 : N	JournalTemplate	    Uporabnik ima več predlog.
