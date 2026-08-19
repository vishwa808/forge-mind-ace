return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={variants[mode]}
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};