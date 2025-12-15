import { Routes } from '@angular/router';
import { Home } from './page/home/home';
import { Service } from './page/service/service';
import { Contact } from './page/contact/contact';
import { DevOps } from './page/service/dev-ops/dev-ops';
import { DataEng } from './page/service/data-eng/data-eng';
import { CloudServices } from './page/service/cloud-services/cloud-services';
import { CyberSecurity } from './page/service/cyber-security/cyber-security';
import { Insurance } from './page/service/insurance/insurance';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'home',component:Home},
    {path:'service',component:Service},
    {path:'contact',component:Contact},
    {path:'dev-ops',component:DevOps},
    {path:'data-eng',component:DataEng},
    {path:'cloud-services',component:CloudServices},
    {path:'cyber-security',component:CyberSecurity},
    {path:'insurance',component:Insurance}

];
