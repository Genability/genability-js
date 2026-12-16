// Live-API tests hit api.genability.com, which intermittently stalls or drops connections.
jest.retryTimes(3);
