import { Component } from '@angular/core';
import { Cards } from "../../ui/cards/cards";
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-district',
  imports: [Cards],
  templateUrl: './district.html',
  styleUrl: './district.css'
})
export class District {
  district=[
    {
    id: 1,
    title: 'Thiruvananthapuram',
    description: 'Capital city of Kerala, known for its rich cultural heritage and beautiful beaches.',
    imglink: 'tvm.jpg'
  },
  {
    id: 2,
    title: 'ekm',
    description: 'A major port city with a blend of modernity and tradition, famous for its backwaters.',
    imglink: 'https://imgs.search.brave.com/e6u2XE_c6bDal1_Lebi7mT9PQ3f6m9OvArlFQ-zU_Tc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/a2VyYWxhdG91cmlz/bS5vcmcvaW1hZ2Vz/L2Rlc3RpbmF0aW9u/L2xhcmdlL3dpbGxp/bmdkb25faXNsYW5k/X2tvY2hpMjAxMzEx/MDUxNzE1MDhfMTgx/XzEuanBn'
  },
  {
    id: 3,
    title: 'Kozhikode',
    description: 'Known for its historical significance and delicious cuisine, especially Malabar biryani.',
    imglink: 'kozhikode.webp'
  },
  {
    id: 4,
    title: 'Kottayam',
    description: 'Famous for its rubber plantations and backwaters, offering a serene environment.',
    imglink: 'https://imgs.search.brave.com/G8ZgBsOOvO-QHO9r5bvMYmoGSlbEgBdDXPkWyv2fkqY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/a2VyYWxhdG91cmlz/bS5vcmcvaW1hZ2Vz/L2VuY2hhbnRpbmdf/a2VyYWxhL2xhcmdl/L2lsYXZlZXpoYXBv/b25jaGlyYTIwMTMx/MDMwMTQwNzQwXzQ0/NV8xLmpwZw'
  },
  {
    id: 5,
    title: 'Palakkad',
    description: 'Known for its scenic beauty and the Palakkad Gap, a natural pass in the Western Ghats.',
    imglink: 'palakkad.jpg'
  },
  {
    id: 6,
    title: 'Alappuzha',
    description: 'Famous for its backwaters and houseboat cruises, often referred to as the "Venice of the East".',
    imglink: 'https://imgs.search.brave.com/W4DfQvihCVieU4bmsNqgto4ZFuw6KdQ_pVUEjzZenag/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvODg5/MzQ4MTIvcGhvdG8v/aW5kaWEtYWVyaWFs/LXZpZXctb2YtYmFj/a3dhdGVycy1maWxs/ZWQtd2l0aC1wbGFu/dHMtYW5kLWEtaG91/c2UtYm9hdC1pcy10/aGVyZS1vbi10aGUt/d2F0ZXItaW4uanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPVlH/ZVphRzRFMGFXeHNI/OGxqTXlpMUN4UXVI/TERBOWhrMnd5QVd0/TkFiSjA9'
  },
  {
    id: 7,
    title: 'Malappuram',
    description: 'Known for its rich cultural heritage and historical significance, with many ancient mosques.',
    imglink: 'https://imgs.search.brave.com/FP9zxo543KUxhoJZ_UuA3yMfjNDrCb_frLSyJLf8qfw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDg0ODA0/NTcucG5n'
  },
  {
    id: 8,
    title: 'Thrissur',
    description: 'Famous for its temples, festivals, and the Thrissur Pooram, a grand temple festival.',
    imglink: 'https://imgs.search.brave.com/k04och2UIZ3QdSLVdGCBkbeSIrlQ45tJ26YryA9kDes/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTU0/MDM3OTg5L3Bob3Rv/L3Rocmlzc3VyLXBv/b3JhbS5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9UTB2S3VU/eWNZOXlUcldSRzZ6/Vk96a0tOVVE4dXFH/RmxrZnZKZFNsUXdz/TT0'
  },
  {
    id: 9,
    title: 'Kannur',
    description: 'Known for its handloom products and the beautiful Muzhappilangad Drive-in Beach.',
    imglink: 'https://imgs.search.brave.com/TMHb_DYTTlortvdzSFX7tSV3FmXHQbn9oCQjatmO61o/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQ5/OTQwNzkxMS9waG90/by9rYW5udXItbGln/aHRob3VzZS1pbi1r/ZXJhbGEtc3RhdGUt/aW5kaWEuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPWxVVkll/YVh2X2FGWlNKanRS/QmIxZjNxZFFZNHlr/WGFYZFRzcHhmNmdB/QkE9'
  },
  {
    id: 10,
    title: 'Idukki',
    description: 'Famous for its hill stations, wildlife sanctuaries, and the Idukki Dam.',
    imglink: 'https://imgs.search.brave.com/Xxi5tmDrdpx7EjfYhLf0-y2EW7QEWT8rPe1ynKoG2dA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTcw/ODM2MTg5L3Bob3Rv/L2Etdmlldy1vZi1p/ZHVra2ktcmVzZXJ2/b2lyLmpwZz9zPTYx/Mng2MTImdz0wJms9/MjAmYz1qcW1OcXFN/Nk53WXZXckxEMTFI/Q2lKSlhKWDVyek5Q/OXB2czRQVy1aN0xN/PQ'
  },
  {
    id: 11,
    title: 'Wayanad',
    description: 'Known for its lush green hills, wildlife sanctuaries, and coffee plantations.',
    imglink: 'wayanad.jpg'
  },
  {
    id: 12,
    title: 'Pathanamthitta',
    description: 'Famous for its temples and the annual pilgrimage to Sabarimala.',
    imglink: 'https://imgs.search.brave.com/7wHWbrkNOudQRSJvZ19D-o7o9chk4TooBSLKi3RIxSM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuaW5kaWFuZXhw/cmVzcy5jb20vMjAx/OC8wOS9zYWJhcmlt/YWxhLXRlbXBsZTc1/OS5qcGc'
  },
  {
    id: 13,
    title: 'Kollam',
    description: 'Known for its cashew industry and the scenic Ashtamudi Lake.',
    imglink: 'https://imgs.search.brave.com/XW9UjX3h2O2Ii4BuM4tWeURExwqgB5CuOZzbZMFsIf4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/a2VyYWxhdG91cmlz/bS5vcmcvaW1hZ2Vz/L2Rlc3RpbmF0aW9u/L2xhcmdlL3RoYW5n/YXNzZXJpX2tvbGxh/bTIwMTUwODExMDg0/ODQ0XzI5Nl8xLmpw/Zw'
  },
  {
    id: 14,
    title: 'Kasargod',
    description: 'Famous for its unique culture, Bekal Fort, and beautiful beaches.',
    imglink: 'https://imgs.search.brave.com/anmmvLZ_G3fTdhLmNybzCva-xIeS99hpZhcJjYz_C4M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/a2VyYWxhdG91cmlz/bS5vcmcvaW1hZ2Vz/L2Rlc3RpbmF0aW9u/L2xhcmdlL2NoYW5k/cmFnaXJpX2ZvcnRf/cml2ZXIyMDEzMTAz/MTEwMzAxOV8xNjVf/MS5qcGc'
  }
]

}
