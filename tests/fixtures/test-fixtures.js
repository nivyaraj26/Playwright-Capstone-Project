
const { test: base, expect } = require('@playwright/test');

const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { ShoppingPage } = require('../pages/ShoppingPage');
const { FormElementsPage } = require('../pages/FormElementsPage');
const { DataTablesPage } = require('../pages/DataTablesPage');
const { InteractionsPage} =require('../pages/InteractionsPage');
const { CounterPage } = require('../pages/CounterPage');
const {UploadsDownloadsPage} = require('../pages/UploadsDownloadsPage')
const {ModalsAlertsPage} = require('../pages/ModalsAlertsPage')
const {FramesWindowsPage} = require('../pages/FramesWindowsPage')
const { ShadowDOMPage } = require('../pages/ShadowDOMPage');
const { MultiStepWizardPage } = require('../pages/MultiStepWizardPage');
const { FlakyRetryPage } = require('../pages/FlakyRetryPage');
const { CustomDatePickerPage } = require('../pages/CustomDatePickerPage');
const { NetworkAPIPage } = require('../pages/NetworkAPIPage');
const { AdvancedScenariosPage } = require('../pages/AdvancedScenariosPage');
const { LocatorsPage } = require('../pages/LocatorsPage');
const { NavigationPage } = require('../pages/NavigationPage');


const { HomeUtils} =require('../../utils/HomeUtils')
const { LoginUtils } = require('../../utils/LoginUtils');
const { ScreenshotUtils } = require('../../utils/ScreenshotUtils');
const { CommonUtils } = require('../../utils/CommonUtils');
const { ShoppingUtils } = require('../../utils/ShoppingUtils');
const { FormElementsUtils } = require('../../utils/FormElementsUtils');
const { DataTablesUtils } = require('../../utils/DataTablesUtils');
const { InteractionsUtils}= require('../../utils/InteractionsUtils')
const { CounterUtils } = require('../../utils/CounterUtils');
const {UploadsDownloadsUtils}=require('../../utils/UploadsDownloadsUtils')
const {ModalsAlertsUtils} = require('../../utils/ModalsAlertsUtils')
const {FramesWindowsUtils} = require('../../utils/FramesWindowsUtils');
const { ShadowDOMUtils } = require('../../utils/ShadowDOMUtils');
const { MultiStepWizardUtils } = require('../../utils/MultiStepWizardUtils');
const { FlakyRetryUtils } = require('../../utils/FlakyRetryUtils')
const { CustomDatePickerUtils } = require('../../utils/CustomDatePickerUtils');
const { NetworkAPIUtils } = require('../../utils/NetworkAPIUtils');
const { AdvancedScenariosUtils } = require('../../utils/AdvancedScenariosUtils');
const { LocatorsUtils } = require('../../utils/LocatorsUtils');
const { NavigationUtils } = require('../../utils/NavigationUtils');

const test = base.extend({

    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },
    homeUtils: async({homePage},use)=>{
        await use(new HomeUtils(homePage));
    },

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    shoppingPage: async ({ page }, use) => {
        await use(new ShoppingPage(page));
    },
    formElementPage: async ({ page }, use) => {
        await use(new FormElementsPage(page));
    },

    loginUtils: async ({ loginPage }, use) => {
        await use(new LoginUtils(loginPage));
    },
    shoppingUtils: async ({ shoppingPage }, use) => {
        await use(new ShoppingUtils(shoppingPage));
    },

    screenshotUtils: async ({ page }, use) => {
        await use(new ScreenshotUtils(page));
    },

    commonUtils: async ({ page }, use) => {
        await use(new CommonUtils(page));
    },
    formElementsUtils: async ({ formElementPage }, use) => {
        await use(new FormElementsUtils(formElementPage));
    },
    dataTablesUtils: async ({ dataTablesPage }, use) => {
        await use(new DataTablesUtils(dataTablesPage));
    },
    dataTablesPage: async ({ page }, use) => {
        await use(new DataTablesPage(page));
    },
    interactionsPage:async({page},use)=>{
        await use(new InteractionsPage(page));
    },
    interactionsUtils: async({interactionsPage},use)=>{
        await use(new InteractionsUtils(interactionsPage));
    },
    counterPage: async ({ page }, use) => {
    await use(new CounterPage(page));
    },

    counterUtils: async ({ counterPage }, use) => {
        await use(new CounterUtils(counterPage));
    },

    uploadsDownloadsPage: async ({ page }, use) => {
    await use(new UploadsDownloadsPage(page));
    },

    uploadsDownloadsUtils: async ({ uploadsDownloadsPage }, use) => {
        await use(new UploadsDownloadsUtils(uploadsDownloadsPage));
    },
    modalsAlertsPage: async ({ page }, use) => {
    await use(new ModalsAlertsPage(page));
    },

    modalsAlertsUtils: async ({ modalsAlertsPage }, use) => {
        await use(new ModalsAlertsUtils(modalsAlertsPage));
    },
    framesWindowsPage: async ({ page }, use) => {
    await use(new FramesWindowsPage(page));
    },

    framesWindowsUtils: async ({ framesWindowsPage }, use) => {
        await use(new FramesWindowsUtils(framesWindowsPage));
    },
    shadowDOMPage: async ({ page }, use) => {
    await use(new ShadowDOMPage(page));
    },

    shadowDOMUtils: async ({ shadowDOMPage }, use) => {
        await use(new ShadowDOMUtils(shadowDOMPage));
    },
    multiStepWizardPage: async ({ page }, use) => {
    await use(new MultiStepWizardPage(page));
    },

    multiStepWizardUtils: async ({ multiStepWizardPage }, use) => {
        await use(new MultiStepWizardUtils(multiStepWizardPage));
    },
    
    flakyRetryPage: async ({ page }, use) => {
    await use(new FlakyRetryPage(page));
    },

    flakyRetryUtils: async ({ flakyRetryPage }, use) => {
        await use(new FlakyRetryUtils(flakyRetryPage));
    },
    customDatePickerPage: async ({ page }, use) => {
    await use(new CustomDatePickerPage(page));
    },

    customDatePickerUtils: async ({ customDatePickerPage }, use) => {
        await use(new CustomDatePickerUtils(customDatePickerPage));
    },
    
    networkAPIPage: async ({ page }, use) => {
    await use(new NetworkAPIPage(page));
    },

    networkAPIUtils: async ({ networkAPIPage }, use) => {
        await use(new NetworkAPIUtils(networkAPIPage));
    },
    advancedScenariosPage: async ({ page }, use) => {
    await use(new AdvancedScenariosPage(page));
    },

    advancedScenariosUtils: async ({ advancedScenariosPage }, use) => {
        await use(new AdvancedScenariosUtils(advancedScenariosPage));
    },
    locatorsPage: async ({ page }, use) => {
        const locatorsPage = new LocatorsPage(page);
        await use(locatorsPage);
    },

    locatorsUtils: async ({ locatorsPage }, use) => {
        const locatorsUtils = new LocatorsUtils(locatorsPage);
        await use(locatorsUtils);
    },
    navigationPage: async ({ page }, use) => {
        const navigationPage = new NavigationPage(page);
        await use(navigationPage);
    },

    navigationUtils: async ({ navigationPage }, use) => {
        const navigationUtils = new NavigationUtils(navigationPage);
        await use(navigationUtils);
    }


});

module.exports = { test, expect };
