
type StudentProps = {
    params: Promise<{
        id: string;
    }>;
};

const students = [
    { id: 1, name: "usman", age: 20 }
];

export default async function Students({ params }: StudentProps) {
    const { id } = await params;

    const student = students.find(
        (item) => item.id === Number(id)
    );

    return (
        <main>
            <h1>Student Profile</h1>

            {student ? (
                <>
                    <h2>Name: {student.name}</h2>
                    <p>Age: {student.age}</p>
                </>
            ) : (
                <h2>Student Not Found</h2>
            )}
        </main>
    );
}
