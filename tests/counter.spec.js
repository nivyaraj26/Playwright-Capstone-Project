const{test, expect} = require('./fixtures/test-fixtures');

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASE_URL);
});
test('Verify Counter Functionality', async ({ counterUtils }) => {

    const result = await counterUtils.verifyCounter();

    console.log('Initial Value:', result.initialValue);
    console.log('After Increment:', result.afterIncrement);
    console.log('After Decrement:', result.afterDecrement);
    console.log('Before Reset:', result.beforeReset);
    console.log('After Reset:', result.afterReset);

    expect(result.initialValue).toBe(0);
    expect(result.afterIncrement).toBe(1);
    expect(result.afterDecrement).toBe(0);
    expect(result.beforeReset).toBe(2);
    expect(result.afterReset).toBe(0);
});

test('Verify Timer Functionality', async ({ counterUtils }) => {
    
    const result = await counterUtils.verifyTimer();

    console.log('Initial Timer:', result.initialTime);
    console.log('After Start:', result.afterStart);
    console.log('After Stop:', result.afterStop);
    console.log('After Waiting:', result.afterWaiting);
    console.log('After Reset:', result.afterReset);

    expect(result.initialTime).toBe('00:00');
    expect(result.afterStart).not.toBe('00:00');
    expect(result.afterWaiting).toBe(result.afterStop);
    expect(result.afterReset).toBe('00:00');
});


