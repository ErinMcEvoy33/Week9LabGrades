function calcMarks(){
	//input
	var subjectcount=parseInt(document.getElementById("subjectcount").value)
	//output
	var grades="";
	//loop through subjects
	for(var i=1;i<=subjectcount;i++){
		var grade=parseInt(prompt("Enter the mark for subject"+i));
		
		grades+="Subject " +i+ " : " + grade+ "<br>";
	}
	
	//print output
	document.getElementById("grades").innerHTML=grades;
}