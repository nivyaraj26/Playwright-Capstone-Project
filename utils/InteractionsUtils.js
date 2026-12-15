class InteractionsUtils {

    constructor(interactionsPage) {
        this.interactionsPage = interactionsPage;
    }


    async verifyHoverElements() {

        const page = this.interactionsPage;

        // Hover Tooltip
        await page.hoverMe.hover();

        const tooltipText = await page.hoverMe.evaluate(el =>
            el.parentElement.getAttribute('data-tooltip')
        );

        // Scale Effect
        const beforeScale = await page.scale.boundingBox();

        await page.scale.hover();

        await page.page.waitForTimeout(500);

        const afterScale = await page.scale.boundingBox();

        // Rotate Effect

        const beforeRotate = await page.rotate.evaluate(el =>
            getComputedStyle(el.parentElement).transform
            );

        await page.rotate.hover();

        await page.page.waitForTimeout(500);

        const afterRotate = await page.rotate.evaluate(el =>
            getComputedStyle(el.parentElement).transform
        );

        // Color Effect

        const beforeColor = await page.color.evaluate(el =>
            getComputedStyle(el).backgroundColor
        );

        await page.color.hover();

        await page.page.waitForTimeout(500);

        const afterColor = await page.color.evaluate(el =>
            getComputedStyle(el).backgroundColor
        );

        return {
            tooltipText,
            beforeScale,
            afterScale,
            beforeRotate,
            afterRotate,
            beforeColor,
            afterColor
        };
    }

    async verifyMouseActions() {

        const page = this.interactionsPage;

        // Hover for Tooltip
        await page.tooltipBtn.hover();

        const tooltipText = await page.tooltipResult.innerText();

        const tooltipVisible = await page.tooltipResult.isVisible();

        // Double Click
        await page.doubleClickBtn.dblclick();

        const doubleClickText = await page.doubleClickResult.innerText();

        // Right Click
        await page.rightClickBtn.click({ button: 'right' });

        const rightClickText = await page.rightClickResult.innerText();

        return {
            tooltipText,
            tooltipVisible,
            doubleClickText,
            rightClickText
        };
    }

    
    async verifyDragAndDrop() {
        const page = this.interactionsPage;

        // 1. Before Reordering
        const beforeReorder = await page.dragItems.allInnerTexts();
        console.log('Before Reordering:', beforeReorder);

        // 2. Reorder
        await page.deploy.dragTo(page.writeCode);
        await page.page.waitForTimeout(500);

        // 3. After Reordering
        const afterReorder = await page.dragItems.allInnerTexts();
        console.log('After Reordering:', afterReorder);
            return {
                beforeReorder,
                afterReorder
            };
        }

                //TOGGLE BUTTONS

    async verifyToggleButtons() {
        const page = this.interactionsPage;

        // Bold
        const bold = page.boldBtn.locator('..');
        await bold.click();
        const boldActive = await bold.evaluate(el =>
            el.classList.contains('active')
        );

        // Italic
        const italic = page.italicBtn.locator('..');
        await italic.click();
        const italicActive = await italic.evaluate(el =>
            el.classList.contains('active')
        );

        // Underline
        const underline = page.underlineBtn.locator('..');
        await underline.click();
        const underlineActive = await underline.evaluate(el =>
            el.classList.contains('active')
        );

        return { boldActive, italicActive, underlineActive };
    }

async verifyNotificationsToggle() {
    const page = this.interactionsPage;

    const initialState = await page.notificationsToggle.isChecked();

    // Turn ON
    await page.notificationsSlider.click();
    const onState = await page.notificationsToggle.isChecked();

    // Turn OFF
    await page.notificationsSlider.click();
    const offState = await page.notificationsToggle.isChecked();

    return {
        initialState,
        onState,
        offState
    };
}
}

module.exports={InteractionsUtils};