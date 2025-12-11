
const HelloWorld = artifacts.require("HelloWorld");

contract("HelloWorld", accounts => {
  it("should have default name 'Unknown'", async () => {
    const instance = await HelloWorld.deployed();
    const name = await instance.yourName();
    assert.equal(name, "Unknown", "Default name should be Unknown");
  });

  it("should update name with setName", async () => {
    const instance = await HelloWorld.deployed();
    await instance.setName("User Name", { from: accounts[0] });
    const name = await instance.yourName();
    assert.equal(name, "User Name", "Name should be updated to 'User Name'");
  });
});
