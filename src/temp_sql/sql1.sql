Create table sample(Id int primary key identity(1,1), Name varchar(30) not null)


exec sp_rename '[naveenrenold].[naveenrenold.Sample]', 'Sample'

insert into Sample values('Test1')
insert into Sample values('Test2')
insert into Sample values('Test3')

Select * from Sample

Select Id,Name from Sample