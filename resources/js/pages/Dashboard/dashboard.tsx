import NavBar from "@/components/NavBar";
import MainLayout from "@/components/ui/MainLayout"
import PaperBox from "@/components/ui/PaperBox";

const Dashboard = () => {



    return (
        <>
            <MainLayout topRight={<NavBar />}>

                <PaperBox>
                    <h1>Habits Table</h1>
                </PaperBox>

                <PaperBox>
                    <h1>Comments</h1>
                </PaperBox>

            </MainLayout>

        </>
    );
};

export default Dashboard
