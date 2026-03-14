package service;


	import model.Student;
	import repository.StudentRepository;
	import org.springframework.stereotype.Service;

	import java.util.List;
	import java.util.Optional;

	@Service
	public class StudentService {
	    private final StudentRepository repo;

	    public StudentService(StudentRepository repo) {
	        this.repo = repo;
	    }

	    public List<Student> getAllStudents() { return repo.findAll(); }

	    public Student addStudent(Student student) { return repo.save(student); }

	    public Optional<Student> getStudentById(Long id) { return repo.findById(id); }

	    public Student updateStudent(Long id, Student updated) {
	        return repo.findById(id).map(student -> {
	            student.setName(updated.getName());
	            student.setEmail(updated.getEmail());
	            student.setCourse(updated.getCourse());
	            return repo.save(student);
	        }).orElse(null);
	    }

	    public boolean deleteStudent(Long id) {
	        if(repo.existsById(id)){
	            repo.deleteById(id);
	            return true;
	        }
	        return false;
	    }
	}
}
