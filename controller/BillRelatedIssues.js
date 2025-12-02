const { createStudent, createBill, createBillDetail, createStudentIssuedBill, selectStudentsInTheSameClass, selectStudentsInTheSameGrade } = require('../model/TalkingToDatabase.js')


async function createStudentC(req, res) {
    try {
        // reg_no , fullname , dob , gender , status , class_id , grade_id) {
        // we need this info from the req
        let { reg_no, fullname, dob, gender, status, class_id, grade_id } = req.body
        let result = await createStudent(reg_no, fullname, dob, gender, status, class_id, grade_id);

        if (result.status === 200) {
            res.send('User successfully created')
        }
        else {
            res.send('User not created')
        }
    } catch (err) {
        console.log(err.message);
        res.send('Error happened while creating')
    }

}


async function issueBillForStudentC(req, res) {
    try {
        // bill_detail_id , student_id , term_id , class_id , year_id , grade_id we need this from the req
        let { bill_detail_id, student_id, term_id, class_id, year_id, grade_id } = req.body;

        let result = await createStudentIssuedBill(bill_detail_id, student_id, term_id, class_id, year_id, grade_id);

        if (result.status === 200) {
            res.send('User successfully created')
        }
        else {
            res.send('User not created')
        }
    } catch (Err) {
        console.log(Err.message);
        res.send('Error while creating the user')
    }
}


// async function issueBillStudentC(req, res){
//     try {
//         const { bill_id, st_id, class_id, grade_id } = req.body;

//         // Fetch the correct student
//         const student = await getStudentByIdClassGrade(st_id, class_id, grade_id);

//         if (!student)
//             return res.status(404).json({ message: "Student not found for class + grade" });

//         // Autofill fields
//         const termid = student.termid;
//         const year_id = student.year_id;

//         const result = await issueBillStudent(
//             bill_id,
//             class_id,
//             st_id,
//             termid,
//             grade_id,
//             year_id
//         );

//         if (!result.success)
//             return res.status(500).json({ message: "Failed to issue bill" });

//         return res.status(200).json({
//             message: "Bill issued to student",
//             student: {
//                 id: student.st_id,
//                 name: student.fullname
//             }
//         });

//     } catch (err) {
//         console.log(err);
//         res.status(500).json({ message: "Server error" });
//     }
// }


// lets write a function to loop through students in a grade
async function IssueBillsToAClassC(req, res) {
    try {
        let { bill_detail_id, class_id, term_id, year_id, grade_id } = req.body;
        // then use class_id to select the students

        let studentsInTheClass = await selectStudentsInTheSameClass(class_id);
        console.log(studentsInTheClass);
        // [ { student_id : shfhrh} ]

        studentsInTheClass.forEach(
            async (student) => {
                let result = await createStudentIssuedBill(bill_detail_id, student.student_id, term_id, class_id, year_id, grade_id)
                if (result.status === 400) {
                    res.send('Having issues creating the student')
                }
            }
        )

        res.send("success.")
    } catch (err){
        res.send(err.message)
    }
    
    
}


module.exports = { createStudentC, IssueBillsToAClassC, issueBillForStudentC }


