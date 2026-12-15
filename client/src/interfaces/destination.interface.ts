export default interface Destination {
  name: string;
  location: string;
  country: string;
  continent: string;
  is_open_to_public: true;
  uuid: string;
  details: [{ fun_fact: string }, { description: string }];
}
