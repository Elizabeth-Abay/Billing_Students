const {newPool} = require('./creatingConnection.js');

// create students
async function createStudent( reg_no , fullname , dob , gender , status , class_id , grade_id) {
    try{
        let result = await newPool.query('INSERT INTO student( reg_no , fullname , dob , gender , status , class_id , grade_id) VALUES( $1 , $2 , $3 , $4 , $5 , $6 , $7)' , [ reg_no ,fullname , dob , gender , status , class_id , grade_id])
        return {status : 200}
    } catch (Err){
        console.log(Err.message);
        return {status : 400}
    }
    
}


async function createBill(title){
    try{
        let res = await newPool.query('INSERT INTO bill(title) VALUES($1)' , [title])
        return {status : 200}
    } catch(Err){
        console.log(Err.message);
        return {status : 400};
    }
}


async function createBillDetail(description , amount , bill_id) {
    try{
        let res = await newPool.query('INSERT INTO bill_detail(description , amount , bill_id) VALUES ($1 , $2 , $3)' , [description , amount , bill_id])
        return {status : 200}
    }catch(Err){
        console.log(Err.message);
        return {status : 400}
    }
    
}


async function createStudentIssuedBill(bill_detail_id , student_id , term_id , class_id , year_id , grade_id){
    try{
        let res = await newPool.query('INSERT INTO student_issued_bills(bill_detail_id , student_id , term_id , class_id , year_id , grade_id) VALUES($1 , $2 , $3 , $4 , $5 , $6)' ,
            [bill_detail_id , student_id , term_id , class_id , year_id , grade_id])
        
        return {status : 200}
    } catch (Err){
        console.log(Err.message)
        return {status : 400}
    }

}


async function selectStudentsInTheSameClass(class_id) {
    try{
        let students = await newPool.query('SELECT student_id FROM student WHERE class_id = $1' , [class_id]);
        console.log("selected Students In The Same class" , students.rows);
        return students.rows;
    } catch (Err){
        console.log(Err.message)
    }
    
}


async function selectStudentsInTheSameGrade(grade_id) {
    try{
        let students = await newPool.query('SELECT student_id FROM student WHERE grade_id = $1' , [grade_id]);
        console.log("selected Students In The Same Grade" , students.rows);
        return students.rows;
    } catch (Err){
        console.log(Err.message)
    } 
}


module.exports = {createStudent , createBill , createBillDetail , createStudentIssuedBill , selectStudentsInTheSameClass , selectStudentsInTheSameGrade }


// selectStudentsInTheSameGrade('b84979f4-f00d-4a99-b1ce-582fbc94ed52') returns an array of objects
// [ {student_id : somevalue}]


// 
// selectStudentsInTheSameClass('303cbb92-564d-45ee-a7f9-57013d5ae5ac');
// createStudentIssuedBill('1f317fe5-55c9-4e8f-bfb6-8a538ce1ca56' , 'dd2c1ab0-b03e-4b03-b51b-e6ece81266d0' , '1b1bf920-feb6-40ba-b8d1-9af0edcff329' , '303cbb92-564d-45ee-a7f9-57013d5ae5ac' , '04a83a9c-c99b-41e5-8d0f-e4e6a88f3109' ,  'b84979f4-f00d-4a99-b1ce-582fbc94ed52' )
// createBillDetail(  'tuition fee for grade one students', 500 , '0dbbbe5a-9369-441e-a8f4-e09456672080')
// createBill('tuition fee')
// createStudent('CODE_1', 'Elias Abay2', '2001-10-21' , 'male' , 'learning' , '303cbb92-564d-45ee-a7f9-57013d5ae5ac' , 'b84979f4-f00d-4a99-b1ce-582fbc94ed52' )
// createStudent('CODE_1', 'Loza Abera2', '2001-10-21' , 'male' , 'learning' , '303cbb92-564d-45ee-a7f9-57013d5ae5ac' , 'b84979f4-f00d-4a99-b1ce-582fbc94ed52' )