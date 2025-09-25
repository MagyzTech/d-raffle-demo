import WithAuth from "../libs/configRoute/withAuth";
import BuyTicketComponent from "../components/BuyTicketComponent";
import Layout from "../components/Layout";

const BuyTicketPage = () => {
  return (
    <Layout title="Buy Tickets | D-Raffles">
      <BuyTicketComponent />
    </Layout>
  );
};

export default WithAuth(BuyTicketPage);
