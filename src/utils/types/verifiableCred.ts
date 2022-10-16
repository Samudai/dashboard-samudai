export interface IVerifiableCredential {
  issuanceDate: string;
  badges: [
    {
      provider: string;
      badgePhoto: string;
      credential: {
        type: ['VerifiableCredential'];
        proof: {
          jws: string;
          created: string;
          proofPurpose: 'assertionMethod';
        };
        issuer: 'Samudai';
        '@context': ['https://www.w3.org/2018/credentials/v1'];
        issuanceDate: string;
        credentialSubject: {
          task: string;
          project: string;
          bounty: string;
          Clan: string;
          skill: string[];
          timeSpent: string;
          '@context': [
            {
              hash: 'https://schema.org/Text';
              provider: 'https://schema.org/Text';
            }
          ];
        };
      };
    }
  ];
}
