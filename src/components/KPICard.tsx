import { motion, HTMLMotionProps } from "framer-motion";

type KPICardProps = {
  title: string;
  value: number;
} & HTMLMotionProps<"div">;

export default function KPICard({ title, value, ...props }: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="p-4 bg-yellow-500 dark:bg-yellow-700 rounded-2xl shadow hover:shadow-md transition"
      {...props}
    >
      <h3 className="text-sm font-medium">{title}</h3>
      <p className="text-2xl font-bold mt-2">{value.toLocaleString()}</p>
    </motion.div>
  );
}
