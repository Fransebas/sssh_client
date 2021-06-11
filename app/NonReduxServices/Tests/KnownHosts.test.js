import { KnownHosts } from '../KnownHosts';


test('getPublicKeysFromServer', async () => {
    let knowHosts = new KnownHosts();
    let keys = await knowHosts.getPublicKeysFromServer("localhost");

    for (let i = 0; i < keys.length; i++) {
        let key = keys[i];
        let hostKey = await knowHosts.getHostKeyFromStr(key);
        expect(hostKey.host).toEqual("localhost");
        expect(hostKey.keyType).toBeDefined();
        expect(hostKey.hashAlgo).toBeDefined();
        expect(hostKey.hash).toBeDefined();
    }
});
