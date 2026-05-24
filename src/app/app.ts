import {Component, OnInit, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {AgGridAngular} from "ag-grid-angular";
import {HttpClient} from "@angular/common/http";
import {Ires_demousers} from "./app_model";
import {AppService} from "./globals/app.service";
import {ClientSideRowModelModule, ColDef, ModuleRegistry, RowSelectionModule} from "ag-grid-community";
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInput} from "@angular/material/input";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatButton, MatFabButton, MatIconButton, MatMiniFabButton} from "@angular/material/button";
import { MatDialogModule,MatDialog } from '@angular/material/dialog';
import {AddComponent, MyErrorStateMatcher} from "./Add/add.component";
import {MatCard, MatCardContent, MatCardTitle} from "@angular/material/card";
import {NgIf} from "@angular/common";
import {MatTab, MatTabGroup} from "@angular/material/tabs";
import {MatIcon} from "@angular/material/icon";
import {MatDivider} from "@angular/material/divider";
import {MatChip, MatChipSet} from "@angular/material/chips";

ModuleRegistry.registerModules([ClientSideRowModelModule, RowSelectionModule]);

@Component({
  selector: 'app-root',
    imports: [AgGridAngular, MatFormFieldModule, MatInputModule, MatInput, MatDialogModule,
        ReactiveFormsModule, MatButton, MatCard, MatCardTitle, MatCardContent, NgIf, MatTab, MatIcon, MatDivider, MatChipSet, MatChip, MatTabGroup, MatMiniFabButton, MatIconButton, MatFabButton],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('testatzos');

  demo_users: Ires_demousers[] = []
    public rowSelection: 'single' | 'multiple' = 'single';

    public gridOptions_details: any;

    private gridApi: any

     Demoform!: FormGroup;

    selected_users= {} as Ires_demousers

    matcher = new MyErrorStateMatcher();



  constructor(private appservice:AppService,private fb: FormBuilder,private dialog: MatDialog) {
  }

  ngOnInit() {


      this.getUsers()

      this.Createform()
  }

  Createform(){
      this.Demoform = this.fb.group({
          id:[0],
          name: ['', Validators.required],
          // email: ['', Validators.required],
          // mobile: ['', Validators.required],
          email: ['',  [Validators.required, Validators.email]],
          mobile: ['', [Validators.required,Validators.pattern("^[0-9]{10}$") ]],
          address: ['', Validators.required]

          // payment_type_outside: ['', Validators.required],
      });
  }
  getUsers() {


      this.appservice.Getusers("https://67e0d94c58cc6bf78523245f.mockapi.io/api/v1/users").subscribe((res: any) => {
          this.demo_users = res
          console.log('resss',res)
      })

  }

    onSelectionChanged_subject(event:any){

      let seleted_row = this.gridApi.getSelectedRows();

      this.selected_users = seleted_row[0];

      this.Demoform.patchValue(seleted_row[0])

    }

    onGridReady_subject_selected(params:any){
        this.gridApi = params.api;

    }

    defaultColDef: ColDef = {
        width: 200,
        editable: true,
    };

    user_details = [
        {
            headerName: '',
            checkboxSelection: true,
            width: 50
        },
        {headerName: 'Id', field: 'id', resizable: true, filter: true,},

        {
            headerName: 'Name', field: 'name', resizable: true,
            filter: true, minWidth: 550
        },
        {headerName: 'Email', field: 'email', resizable: true, filter: true,},
        {headerName: 'Mobile', field: 'mobile', resizable: true, filter: true,},

        {headerName: 'Address', field: 'address', resizable: true, filter: true,},

        {headerName: 'Address', field: 'createdAt', resizable: true, filter: true,},



    ];

    Create_user() {

        if(this.Demoform.invalid) {
            alert('Form invalid')
            return
        }

        let jsonin = {

            name: this.Demoform.controls['name'].value,
            email: this.Demoform.controls['email'].value,
            mobile: this.Demoform.controls['mobile'].value,
            address: this.Demoform.controls['address'].value,

        };

        this.appservice
            .CreateUser(
                "https://67e0d94c58cc6bf78523245f.mockapi.io/api/v1/users",
                jsonin
            )
            .subscribe((res: any) => {

                console.log('created', res);

                this.getUsers();
                alert("Created successfully");


                this.Demoform.reset();

            });

    }

    Update_user() {

        let id = this.selected_users.id;

        console.log(id)

        let jsonin = this.Demoform.value;

        this.appservice
            .UpdateUser(
                `https://67e0d94c58cc6bf78523245f.mockapi.io/api/v1/users/${id}`,
                jsonin
            )
            .subscribe((res: any) => {

                console.log('updated', res);
                alert("Updated successfully");

                this.getUsers();

                this.Demoform.reset();

            });

    }

    Delete_user() {

        let id = this.selected_users.id;

        this.appservice
            .DeleteUser(
                `https://67e0d94c58cc6bf78523245f.mockapi.io/api/v1/users/${id}`
            )
            .subscribe((res: any) => {
                console.log('deleted');

                alert("Deleted successfully");

                this.getUsers();

                this.Demoform.reset();

            });

    }

    openDialog(){
        // const dialogRef = this.dialog.open(AddComponent, {
        //     width: '800px',
        //     height: '800px',
        //
        //     data: this.selected_users
        // });
    }
}
